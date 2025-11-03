import React, { memo } from 'react';
import { usePhrases } from '../context/PhrasesContext';

function PhraseCard({ phrase }) {
  const { deletePhrase } = usePhrases();
  
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
      <div className="p-5 flex flex-col h-full">
        <p className="text-[1.05rem] leading-relaxed text-gray-800 mb-4 flex-1 break-words">
          {phrase.text}
        </p>
        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
          <span className="text-sm text-gray-500 font-medium">{phrase.createdAt}</span>
          <button 
            onClick={() => deletePhrase(phrase.id)} 
            className="bg-red-50 p-3 border border-red-200 h-9 rounded-md cursor-pointer text-lg flex items-center justify-center transition hover:bg-red-100 hover:border-red-300 hover:scale-105 active:scale-95"
            aria-label="Remove"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

export default memo(PhraseCard);
