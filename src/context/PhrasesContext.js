import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';

const PhrasesContext = createContext(null);

export function PhrasesProvider({ children }) {
  const [phrases, setPhrases] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const addPhrase = useCallback((text) => {
    const phrase = {
      id: Date.now(),
      text,
      createdAt: new Date().toLocaleDateString()
    };
    setPhrases(prev => [phrase, ...prev]);
  }, []);

  const deletePhrase = useCallback((id) => {
    setPhrases(prev => prev.filter(phrase => phrase.id !== id));
  }, []);

  const filteredPhrases = useMemo(() => {
    return phrases.filter(phrase =>
      phrase.text.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [phrases, searchTerm]);

  const value = useMemo(() => ({
    phrases,
    searchTerm,
    filteredPhrases,
    addPhrase,
    deletePhrase,
    setSearchTerm
  }), [phrases, searchTerm, filteredPhrases, addPhrase, deletePhrase, setSearchTerm]);

  return (
    <PhrasesContext.Provider value={value}>
      {children}
    </PhrasesContext.Provider>
  );
}

export function usePhrases() {
  const context = useContext(PhrasesContext);
  if (!context) {
    throw new Error('usePhrases must be used within a PhrasesProvider');
  }
  return context;
}

