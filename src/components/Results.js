import React from 'react';
import PhraseCard from './PhraseCard';
import NoResults from './NoResults';
import { usePhrases } from '../context/PhrasesContext';

function Results() {
  const { phrases, filteredPhrases } = usePhrases();

  if (filteredPhrases.length === 0) {
    return <NoResults hasPhrases={phrases.length > 0} />;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-8">
      {filteredPhrases.map((phrase) => (
        <PhraseCard
          key={phrase.id}
          phrase={phrase}
        />
      ))}
    </div>
  );
}

export default Results;

