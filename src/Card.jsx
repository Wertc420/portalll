import React from 'react';

function Card({ title, description, darkMode }) {
  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div
        className={`card h-100 shadow-sm ${
          darkMode ? 'bg-secondary text-white border-light' : 'bg-white text-dark'
        }`}
      >
        <div className="card-body">
          <h5 className="card-title fw-bold">{title}</h5>
          <p className="card-text">{description}</p>
        </div>
      </div>
    </div>
  );
}

export default Card;