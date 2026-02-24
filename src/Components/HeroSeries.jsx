import LeagueCard from './LeagueCard';
import leagueData from '../json/League.json';

export default function HeroSeries() {
    return (
        <div className="min-h-screen bg-black dark:bg-white py-20 w-full ps-20">
            <div className="w-full">
                {/* Heading with Show All Button */}
                <div className="flex items-center justify-between mb-16">
                    <h2 className="text-4xl lg:text-6xl font-bold text-white dark:text-black">
                        Football Leagues
                    </h2>
                    <button 
                        onClick={() => window.location.href = '/all-leagues'}
                        className="px-6 py-3 bg-blue-600 dark:bg-blue-400 text-white dark:text-black rounded-lg font-medium hover:bg-blue-700 dark:hover:bg-blue-500 transition-colors duration-200"
                    >
                        Show All
                    </button>
                </div>

                {/* League Cards Grid - Only 6 leagues */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {leagueData.response.slice(0, 6).map((league) => (
                        <LeagueCard key={league.league.id} league={league} />
                    ))}
                </div>
            </div>
        </div>
    )
}