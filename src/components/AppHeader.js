import React, { memo } from 'react';

function AppHeader() {
  return (
    <header className="text-center text-white mb-10 py-5">
      <h1 className="text-4xl sm:text-5xl font-bold drop-shadow">Phrase Manager</h1>
      <p className="text-base sm:text-lg opacity-95">This is a demo for IT Patagonia</p>
    </header>
  );
}

export default memo(AppHeader);

