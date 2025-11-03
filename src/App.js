import React from 'react';
import AppHeader from './components/AppHeader';
import PhraseForm from './components/PhraseForm';
import SearchBar from './components/SearchBar';
import CardsCount from './components/CardsCount';
import Results from './components/Results';

function App() {

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 p-4 sm:p-6">
      <div className="max-w-screen-2xl mx-auto">
        <AppHeader />
        <PhraseForm />
        <SearchBar />
        <CardsCount />
        <Results />
      </div>
    </div>
  );
}

export default App;
