import LeagueCard from './LeagueCard';
import leagueData from '../json/League.json';
import { useState, useRef, useEffect } from 'react';

// Custom Dropdown Component for a cleaner UI
const MultiSelectDropdown = ({ label, options, selected, onToggle }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-3">
        {label} {selected.length > 0 && `(${selected.length})`}
      </label>
      
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-black border border-gray-800 rounded-lg py-2.5 px-4 text-sm font-semibold text-left flex justify-between items-center focus:border-white transition-all"
      >
        <span className="truncate">
          {selected.length === 0 ? `Select ${label}` : selected.join(', ')}
        </span>
        <svg className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
      </button>

      {/* Floating Menu */}
      {isOpen && (
        <div className="absolute z-50 mt-2 w-full bg-black border border-gray-800 rounded-xl shadow-2xl max-h-60 overflow-y-auto custom-scrollbar">
          {options.map((opt) => (
            <div
              key={opt}
              onClick={() => onToggle(opt)}
              className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-gray-900 transition-colors"
            >
              <span className={`text-sm ${selected.includes(opt.toString()) ? 'text-white font-bold' : 'text-gray-400'}`}>
                {opt}
              </span>
              {selected.includes(opt.toString()) && (
                <span className="w-2 h-2 bg-white rounded-full"></span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default function AllLeagues() {
  const [selectedCountries, setSelectedCountries] = useState([]);
  const [selectedYears, setSelectedYears] = useState([]);

  const countries = [...new Set(leagueData.response.map(l => l.country.name))].sort();
  const years = [...new Set(leagueData.response.flatMap(l => l.seasons.map(s => s.year)))].sort((a, b) => b - a).map(String);

  const filteredLeagues = leagueData.response.filter(league => {
    const countryMatch = selectedCountries.length === 0 || selectedCountries.includes(league.country.name);
    const yearMatch = selectedYears.length === 0 || league.seasons.some(s => selectedYears.includes(s.year.toString()));
    return countryMatch && yearMatch;
  });

  const toggleFilter = (item, currentList, setter) => {
    const val = item.toString();
    setter(currentList.includes(val) ? currentList.filter(i => i !== val) : [...currentList, val]);
  };

  return (
    <div className="min-h-screen bg-black text-white py-16 px-6 lg:px-12 mt-15">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-black tracking-tighter uppercase italic mb-12 border-b border-gray-900 pb-8">
          LEAGUE      <span className="text-gray-600 not-italic">Explorer</span>
        </h2>

        <div className="mb-12 p-8 bg-black border border-gray-900 rounded-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <MultiSelectDropdown 
              label="Countries" 
              options={countries} 
              selected={selectedCountries} 
              onToggle={(val) => toggleFilter(val, selectedCountries, setSelectedCountries)} 
            />
            <MultiSelectDropdown 
              label="Years" 
              options={years} 
              selected={selectedYears} 
              onToggle={(val) => toggleFilter(val, selectedYears, setSelectedYears)} 
            />
          </div>

          {/* Active Filter Chips */}
          <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-gray-900">
            <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Active:</span>
            {selectedCountries.concat(selectedYears).length > 0 ? (
              <>
                {selectedCountries.map(c => (
                  <div key={c} className="flex items-center bg-white text-black pl-3 pr-1 py-1 rounded-md">
                    <span className="text-[10px] font-black uppercase">{c}</span>
                    <button onClick={() => toggleFilter(c, selectedCountries, setSelectedCountries)} className="ml-2 w-5 h-5 flex items-center justify-center hover:bg-black hover:text-white transition-colors">×</button>
                  </div>
                ))}
                {selectedYears.map(y => (
                  <div key={y} className="flex items-center bg-white text-black pl-3 pr-1 py-1 rounded-md">
                    <span className="text-[10px] font-black uppercase">{y}</span>
                    <button onClick={() => toggleFilter(y, selectedYears, setSelectedYears)} className="ml-2 w-5 h-5 flex items-center justify-center hover:bg-black hover:text-white transition-colors">×</button>
                  </div>
                ))}
                <button onClick={() => {setSelectedCountries([]); setSelectedYears([]);}} className="text-[10px] font-bold text-red-500 uppercase ml-2">Reset</button>
              </>
            ) : (
              <span className="text-xs text-gray-700 italic">Showing all competitions</span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredLeagues.map((league) => (
            <LeagueCard key={league.league.id} league={league} />
          ))}
        </div>
      </div>
    </div>
  );
}