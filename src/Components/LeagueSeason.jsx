import { useParams, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import leagueData from '../json/League.json';
import { fetchFootballData } from '../utils/footballApi';
import VisualizationModal from './VisualizationModal';

export default function LeagueSeason() {
  const { leagueId, seasonYear } = useParams();
  const location = useLocation();
  const [standings, setStandings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterWon, setFilterWon] = useState('');
  const [filterDraw, setFilterDraw] = useState('');
  const [filterPoints, setFilterPoints] = useState('');
  const [sortOrder, setSortOrder] = useState('rank-asc');
  const [topScorers, setTopScorers] = useState([]);
  const [loadingScorers, setLoadingScorers] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState('');
  
  // Get data passed from navigation state
  const { league, season } = location.state || {};
  
  // If no data passed, fallback to URL parameters
  const fallbackLeague = leagueData.response.find(l => l.league.id.toString() === leagueId);
  const fallbackSeason = fallbackLeague?.seasons.find(s => s.year.toString() === seasonYear);
  
  // Use passed data or fallback
  const displayLeague = league || fallbackLeague;
  const displaySeason = season || fallbackSeason;

  // Filter and sort standings based on filter values
  const filteredAndSortedStandings = standings
    .filter(team => {
      const wonMatch = filterWon === '' || team.all.win.toString().includes(filterWon);
      const drawMatch = filterDraw === '' || team.all.draw.toString().includes(filterDraw);
      const pointsMatch = filterPoints === '' || team.points.toString().includes(filterPoints);
      return wonMatch && drawMatch && pointsMatch;
    })
    .sort((a, b) => {
      const [field, order] = sortOrder.split('-');
      const aValue = field === 'rank' ? a.rank : field === 'points' ? a.points : field === 'won' ? a.all.win : a.all.draw;
      const bValue = field === 'rank' ? b.rank : field === 'points' ? b.points : field === 'won' ? b.all.win : b.all.draw;
      
      if (order === 'asc') {
        return aValue - bValue;
      } else {
        return bValue - aValue;
      }
    });

  // Fetch standings data
  useEffect(() => {
    const fetchStandings = async () => {
      try {
        setLoading(true);
        const endpoint = `standings?league=${leagueId}&season=${seasonYear}`;
        console.log('Fetching standings from:', endpoint);
        const data = await fetchFootballData(endpoint);
        console.log('API Response:', data);
        
        // Handle different response structures - try multiple paths
        let standingsData = [];
        if (data && data.response && data.response.length > 0) {
          // The structure is: response[0].league.standings[0] (array of teams)
          if (data.response[0].league && data.response[0].league.standings) {
            // Try standings[0] first (most common structure)
            if (Array.isArray(data.response[0].league.standings[0])) {
              standingsData = data.response[0].league.standings[0];
            } else if (Array.isArray(data.response[0].league.standings)) {
              // Fallback: standings might be directly an array
              standingsData = data.response[0].league.standings;
            }
          }
          // Additional fallbacks
          else if (data.response[0].standings && Array.isArray(data.response[0].standings[0])) {
            standingsData = data.response[0].standings[0];
          } else if (Array.isArray(data.response[0])) {
            standingsData = data.response[0];
          }
        }
        
        console.log('Final standings data:', standingsData);
        console.log('Standings length:', standingsData.length);
        setStandings(standingsData);
      } catch (error) {
        console.error('Error fetching standings:', error);
        setStandings([]);
      } finally {
        setLoading(false);
      }
    };

    fetchStandings();
  }, [leagueId, seasonYear]);
    // Fetch top scorers data
    useEffect(() => {
      const fetchTopScorers = async () => {
        try {
          setLoadingScorers(true);
          const endpoint = `players/topscorers?season=${seasonYear}&league=${leagueId}`;
          console.log('Fetching top scorers from:', endpoint);
          const data = await fetchFootballData(endpoint);
          console.log('Top scorers response:', data);
          
          if (data && data.response) {
            setTopScorers(data.response.slice(0, 10)); // Show top 10 scorers
          }
        } catch (error) {
          console.error('Error fetching top scorers:', error);
          setTopScorers([]);
        } finally {
          setLoadingScorers(false);
        }
      };

      fetchTopScorers();
    }, [leagueId, seasonYear]);

  return (
    <div className="min-h-screen bg-black text-white py-16 px-6 lg:px-12 mt-15">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-black tracking-tighter uppercase italic mb-12 border-b border-gray-900 pb-8">
          SEASON      <span className="text-gray-600 not-italic">Explorer</span>
        </h2>

        {displayLeague && displaySeason ? (
          <>
            {/* League Header */}
            <div className="mb-12 p-8 bg-black border border-gray-900 rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold">League Information</h3>
              </div>
              <div className="flex items-center gap-6 mb-6">
                <img 
                  src={displayLeague.league.logo} 
                  alt={displayLeague.league.name}
                  className="w-20 h-20 object-contain"
                />
                <div>
                  <h3 className="text-3xl font-bold">{displayLeague.league.name}</h3>
                  <p className="text-gray-400">{displayLeague.country.name}</p>
                  <p className="text-lg font-semibold text-gray-300">
                    {seasonYear} Season
                  </p>
                  <p className="text-sm text-gray-500">
                    {displaySeason.start} - {displaySeason.end}
                  </p>
                </div>
              </div>
            </div>

            {/* Top Scorers Section */}
            <div className="mb-12 p-8 bg-black border border-gray-900 rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold">Top Scorers</h3>
                <button
                  onClick={() => {
                    setModalContent('top-scorers');
                    setShowModal(true);
                  }}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 font-medium text-sm"
                >
                  Visualize
                </button>
              </div>
              
              {loadingScorers ? (
                <div className="text-center text-gray-500 py-8">
                  <p>Loading top scorers data...</p>
                </div>
              ) : topScorers.length > 0 ? (
                <div className="max-h-96 overflow-y-auto custom-scrollbar pr-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {topScorers.map((player, index) => (
                      <div key={player.player?.id || index} className="bg-black from-gray-900 to-black border border-gray-800 rounded-xl p-5 hover:border-gray-600 transition-all duration-300 hover:shadow-lg hover:shadow-gray-900/50">
                        <div className="flex items-start gap-4">
                          {/* Rank Badge */}
                          <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                            index === 0 ? 'bg-yellow-500 text-black' :
                            index === 1 ? 'bg-gray-400 text-black' :
                            index === 2 ? 'bg-orange-600 text-white' :
                            'bg-gray-700 text-white'
                          }`}>
                            {index + 1}
                          </div>
                          
                          {/* Player Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-3">
                              <img 
                                src={player.player?.photo} 
                                alt={player.player?.name}
                                className="w-14 h-14 rounded-full object-cover border-2 border-gray-600 shadow-md"
                              />
                              <div className="min-w-0 flex-1">
                                <h4 className="text-lg font-bold text-white truncate">
                                  {player.player?.name}
                                </h4>
                                <p className="text-sm text-gray-400 truncate">
                                  {player.statistics?.[0]?.team?.name}
                                </p>
                              </div>
                            </div>
                            
                            {/* Stats Grid */}
                            <div className="grid grid-cols-3 gap-3 text-center">
                              <div className="bg-gray-800/50 rounded-lg p-2">
                                <div className="text-xl font-bold text-green-400">
                                  {player.statistics?.[0]?.goals?.total || 0}
                                </div>
                                <div className="text-xs text-gray-500 uppercase tracking-wide">Goals</div>
                              </div>
                              <div className="bg-gray-800/50 rounded-lg p-2">
                                <div className="text-xl font-bold text-blue-400">
                                  {player.statistics?.[0]?.assists || 0}
                                </div>
                                <div className="text-xs text-gray-500 uppercase tracking-wide">Assists</div>
                              </div>
                              <div className="bg-gray-800/50 rounded-lg p-2">
                                <div className="text-xl font-bold text-purple-400">
                                  {player.statistics?.[0]?.games?.appearences || 0}
                                </div>
                                <div className="text-xs text-gray-500 uppercase tracking-wide">Matches</div>
                              </div>
                            </div>
                            
                            {/* Additional Stats */}
                            <div className="mt-3 flex items-center justify-between text-xs">
                              <div className="flex items-center gap-4">
                                <span className="text-gray-500">
                                  <span className="text-yellow-400 font-medium">{player.statistics?.[0]?.goals?.total || 0}</span> GPG
                                </span>
                                <span className="text-gray-500">
                                  Age: <span className="text-gray-300 font-medium">{player.player?.age || 'N/A'}</span>
                                </span>
                              </div>
                              <div className="text-gray-400">
                                {player.player?.nationality || 'N/A'}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-500 py-8">
                  <p>No top scorers data available</p>
                </div>
              )}
            </div>

            {/* Standings Section */}
            <div className="p-8 bg-black border border-gray-900 rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold">League Standings</h3>
                <button
                  onClick={() => {
                    setModalContent('standings');
                    setShowModal(true);
                  }}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors duration-200 font-medium text-sm"
                >
                  Visualize
                </button>
              </div>
              
              {/* Filters */}
              <div className="mb-6 p-4 bg-black border border-gray-900 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                      Won
                    </label>
                    <input
                      type="text"
                      value={filterWon}
                      onChange={(e) => setFilterWon(e.target.value)}
                      placeholder="Filter by wins..."
                      className="w-full bg-black border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-gray-600"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                      Draw
                    </label>
                    <input
                      type="text"
                      value={filterDraw}
                      onChange={(e) => setFilterDraw(e.target.value)}
                      placeholder="Filter by draws..."
                      className="w-full bg-black border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-gray-600"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                      Points
                    </label>
                    <input
                      type="text"
                      value={filterPoints}
                      onChange={(e) => setFilterPoints(e.target.value)}
                      placeholder="Filter by points..."
                      className="w-full bg-black border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-gray-600"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                      Sort By
                    </label>
                    <select
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value)}
                      className="w-full bg-black border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-gray-600"
                    >
                      <option value="rank-asc">Rank (Low to High)</option>
                      <option value="rank-desc">Rank (High to Low)</option>
                      <option value="points-asc">Points (Low to High)</option>
                      <option value="points-desc">Points (High to Low)</option>
                      <option value="won-asc">Won (Low to High)</option>
                      <option value="won-desc">Won (High to Low)</option>
                      <option value="draw-asc">Draw (Low to High)</option>
                      <option value="draw-desc">Draw (High to Low)</option>
                    </select>
                  </div>
                </div>
              </div>
              
              {loading ? (
                <div className="text-center text-gray-500 py-8">
                  <p>Loading standings data...</p>
                </div>
              ) : filteredAndSortedStandings.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-800">
                        <th className="text-left py-3 px-4 text-sm font-bold text-gray-400 uppercase tracking-wider">Rank</th>
                        <th className="text-left py-3 px-4 text-sm font-bold text-gray-400 uppercase tracking-wider">Team</th>
                        <th className="text-center py-3 px-4 text-sm font-bold text-gray-400 uppercase tracking-wider">Played</th>
                        <th className="text-center py-3 px-4 text-sm font-bold text-gray-400 uppercase tracking-wider">Won</th>
                        <th className="text-center py-3 px-4 text-sm font-bold text-gray-400 uppercase tracking-wider">Draw</th>
                        <th className="text-center py-3 px-4 text-sm font-bold text-gray-400 uppercase tracking-wider">Lost</th>
                        <th className="text-center py-3 px-4 text-sm font-bold text-gray-400 uppercase tracking-wider">Goals</th>
                        <th className="text-center py-3 px-4 text-sm font-bold text-gray-400 uppercase tracking-wider">GD</th>
                        <th className="text-center py-3 px-4 text-sm font-bold text-gray-400 uppercase tracking-wider">Points</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredAndSortedStandings.map((team) => (
                        <tr key={team.team.id} className="border-b border-gray-800 hover:bg-gray-900 transition-colors">
                          <td className="py-3 px-4">
                            <span className={`font-bold text-lg ${
                              team.rank <= 4 ? 'text-green-500' : 
                              team.rank >= filteredAndSortedStandings.length - 2 ? 'text-red-500' : 
                              'text-white'
                            }`}>
                              {team.rank}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <img 
                                src={team.team.logo} 
                                alt={team.team.name}
                                className="w-8 h-8 object-contain"
                              />
                              <span className="font-medium">{team.team.name}</span>
                            </div>
                          </td>
                          <td className="text-center py-3 px-4 text-gray-300">{team.all.played}</td>
                          <td className="text-center py-3 px-4 text-gray-300">{team.all.win}</td>
                          <td className="text-center py-3 px-4 text-gray-300">{team.all.draw}</td>
                          <td className="text-center py-3 px-4 text-gray-300">{team.all.lose}</td>
                          <td className="text-center py-3 px-4 text-gray-300">
                            {team.all.goals.for}:{team.all.goals.against}
                          </td>
                          <td className="text-center py-3 px-4">
                            <span className={`font-medium ${
                              team.goalsDiff > 0 ? 'text-green-500' : 
                              team.goalsDiff < 0 ? 'text-red-500' : 
                              'text-gray-400'
                            }`}>
                              {team.goalsDiff > 0 ? '+' : ''}{team.goalsDiff}
                            </span>
                          </td>
                          <td className="text-center py-3 px-4">
                            <span className="font-bold text-lg">{team.points}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center text-gray-500 py-8">
                  <p>No standings data available for this season</p>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="text-center text-gray-500">
            <p>League or season not found</p>
          </div>
        )}
      </div>
      
      {/* Visualization Modal */}
      <VisualizationModal
        show={showModal}
        onClose={() => setShowModal(false)}
        modalContent={modalContent}
        topScorers={topScorers}
        standings={filteredAndSortedStandings}
        leagueInfo={displayLeague}
      />
    </div>
  );
}

// Custom scrollbar styles
const style = document.createElement('style');
style.textContent = `
  .custom-scrollbar::-webkit-scrollbar {
    width: 6px;
  }
  .custom-scrollbar::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 3px;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.3);
    border-radius: 3px;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.5);
  }
`;
if (!document.head.querySelector('style[data-scrollbar]')) {
  style.setAttribute('data-scrollbar', 'true');
  document.head.appendChild(style);
}

