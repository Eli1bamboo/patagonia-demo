import React, { useState } from 'react';
import { usePhrases } from '../context/PhrasesContext';

function PhraseForm() {
  const [inputValue, setInputValue] = useState('');
  const { addPhrase } = usePhrases();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedValue = inputValue.trim();
    
    if (trimmedValue) {
      addPhrase(trimmedValue);
      setInputValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-xl mb-8">
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a phrase..."
          className="w-full sm:flex-1 px-5 py-4 border-2 border-gray-200 rounded-lg text-base outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-200 placeholder-gray-400"
          maxLength="500"
        />
        <button 
          type="submit" 
          className="w-full sm:w-auto px-6 py-3 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-lg font-semibold transition shadow hover:translate-y-[-2px] hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!inputValue.trim()}
        >
          Add Phrase
        </button>
      </div>
      {inputValue.length > 0 && (
        <div className="mt-2 text-sm text-gray-600 text-left">
          {inputValue.length}/500 characters
        </div>
      )}
    </form>
  );
}

export default PhraseForm;
