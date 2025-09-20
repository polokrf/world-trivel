import React, { useState } from 'react';
import './country.css'

const Country = ({ country, handleVisiteCount, hendleCount, handleRemove }) => {
  const [visited, setVisited] = useState(false);

  const handleVisited = (id) => {
    if (visited) {
      setVisited(false);
    } else {
      setVisited(true);
    }
    handleVisiteCount(country, visited);
    hendleCount(visited);
    
  };

  return (
    <div className={`child ${visited && 'border'}`}>
      <div>
        <img
          className="img"
          src={country.flags.flags.png}
          alt={country.flags.flags.alt}
        />
        <h1>Name : {country.name.common}</h1>
        <h3>Region : {country.region.region}</h3>
        <h4>
          {' '}
          Area :{country.area.area} -{' '}
          {country.area.area > 300000
            ? 'it is big country'
            : 'it is small country'}
        </h4>
        <button
          onClick={ handleVisited}
          className={`btn ${visited && 'btn2'}`}
        >
          {visited ? ' Visited' : 'NOT Visited'}
        </button>
      </div>
    </div>
  );
};

export default Country;