import React, { useState, useEffect } from 'react';

function ButtonMsg() {
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const savedName = localStorage.getItem('ufcUserName');
    if (savedName) {
      setUserName(savedName);
    }
  }, []);

  const handleAskName = () => {
    const enteredName = prompt('Podaj swoje imię:');
    if (enteredName && enteredName.trim() !== '') {
      const cleanName = enteredName.trim();
      localStorage.setItem('ufcUserName', cleanName);
      setUserName(cleanName);
    }
  };

  return (
    <div className="mb-4 d-flex align-items-center gap-3 flex-wrap">
      <button className="btn btn-primary" onClick={handleAskName}>
        Przedstaw się
      </button>
      {userName && (
        <span className="fs-5 fw-bold">Witaj ponownie, {userName}!</span>
      )}
    </div>
  );
}

export default ButtonMsg;