import React from 'react';

function Header({ darkMode, setDarkMode, quote }) {
  return (
    <header className="p-4 mb-4 rounded shadow-sm bg-danger text-white">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
        <h1 className="m-0">Portal o UFC – Main Eventy Gal Numerowanych</h1>
        <button
          className="btn btn-outline-light"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? 'Tryb jasny' : 'Tryb ciemny'}
        </button>
      </div>
      <p className="mt-3 mb-0 fst-italic">Ciekawostka dnia: {quote}</p>
    </header>
  );
}

export default Header;