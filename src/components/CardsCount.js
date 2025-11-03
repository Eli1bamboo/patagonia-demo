import React from 'react';
import { usePhrases } from '../context/PhrasesContext';
import useCardsCount from '../hooks/useCardsCount';

function CardsCount() {
    const { phrases, filteredPhrases } = usePhrases();
    const displayText = useCardsCount(filteredPhrases.length, phrases.length);

  return (
    <div className="text-center text-white my-5 text-base opacity-90 font-medium">
      <span>{displayText}</span>
    </div>
  );
}

export default CardsCount;

