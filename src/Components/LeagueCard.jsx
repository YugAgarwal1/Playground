import { useNavigate } from 'react-router-dom';

export default function LeagueCard({ league }) {
  const navigate = useNavigate();

  const handleSeasonClick = (leagueId, seasonYear, seasonData) => {
    navigate(`/league/${leagueId}/season/${seasonYear}`, { 
      state: { 
        league: league, 
        season: seasonData 
      } 
    });
  };

  return (
    <div className="group relative bg-black dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl p-5 hover:border-black dark:hover:border-white transition-all duration-300 shadow-sm">
      
      {/* Header Section */}
      <div className="flex items-start gap-4 mb-5">
        <img 
          src={league.league.logo} 
          alt={league.league.name}
          className="w-10 h-10 object-contain"
        />
        <div className="flex-1">
          <span className="text-[10px] uppercase tracking-[0.15em] text-brand font-bold block">
            {league.country.name}
          </span>
          <h3 className="text-md font-bold text-white dark:text-white leading-tight">
            {league.league.name}
          </h3>
        </div>
      </div>

      {/* Seasons Section */}
      <div className="border-t border-gray-100 dark:border-gray-900 pt-4">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">
          Seasons
        </p>

        <div className="flex flex-nowrap gap-3 overflow-x-auto pb-3 custom-scrollbar">
          {league.seasons.map((season) => (
            <button
              key={season.year}
              onClick={() => handleSeasonClick(league.league.id, season.year, season)}
              className={`inline-flex items-center justify-center text-[12px] min-w-[70px] h-[45px] rounded-lg border transition-all shrink-0 ${
                season.current 
                  ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white font-bold' 
                  : 'bg-transparent text-white dark:text-gray-400 border-gray-200 dark:border-gray-800 hover:border-black dark:hover:border-white'
              }`}
            >
              {season.year}
              {season.current && <span className="ml-1 text-[8px]">●</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Native CSS for the horizontal scrollbar */}
      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          height: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e5e7eb;
          border-radius: 10px;
        }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #374151;
        }
      `}} />
    </div>
  );
}