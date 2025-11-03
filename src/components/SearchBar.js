import React from 'react';
import { usePhrases } from '../context/PhrasesContext';

function SearchBar() {
  const { searchTerm, setSearchTerm } = usePhrases();

  return (
    <div className="mb-2">
      <div className="relative flex items-center bg-white rounded-xl px-4 shadow-lg transition-all duration-300 focus-within:ring-2 focus-within:ring-indigo-300">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search phrases..."
          className="flex-1 py-4 bg-transparent outline-none text-base placeholder-gray-400"
        />
        {searchTerm && (
          <button 
            onClick={() => setSearchTerm('')}
            className="ml-2 w-7 h-7 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-sm hover:bg-gray-200 transition"
            aria-label="Clear"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBar;
