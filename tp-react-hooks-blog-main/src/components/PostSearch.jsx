import React, { useState } from 'react';

const PostSearch = ({ onSearch = () => {} }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(inputValue);
  };

  const handleClear = () => {
    setInputValue('');
    onSearch('');
  };

  return (
    <div className="card mb-4 shadow-sm">
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Rechercher par titre ou contenu..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button className="btn btn-primary" type="submit">
              🔍 Rechercher
            </button>
            {inputValue && (
              <button 
                className="btn btn-outline-secondary" 
                type="button"
                onClick={handleClear}
              >
                ✖ Effacer
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostSearch;