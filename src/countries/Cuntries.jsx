import React, { use, useState } from 'react';
import Country from './country/Country';
import './countries.css'
import Visited from '../Visited';

const Cuntries = ({ countriesData }) => {
  const countries = use(countriesData);
  const countriesLength = countries.countries;

  const [count, setCount] = useState(0);

  const hendleCount = (visited)=>{
    if (!visited) {
      setCount(count + 1)
    }else {
      setCount(count - 1)
    }
     
     
    
  }

  const [visitedCount, setVisitedCount] = useState([])

  const handleVisiteCount = (country, visited) => {
    if (!visited) {
      const visitedNumber = [...visitedCount, country];

      setVisitedCount(visitedNumber);
    } 
    

  };
    
  

  

  
  const handleRemove = (id) => {
    const vis = visitedCount.filter(
      items => items.cca3.cca3 !== id
     
    )
     setVisitedCount(vis);
  };

  const [clear,setClear]=useState(false)
  const handleAllClear = () => {
    setClear(true);
    if (clear) {
      setVisitedCount([])
    }
  }



  
  return (
    <div className="m">
      <div className="visited">
        <h1>World-country : {countriesLength.length}</h1>
        <h2>visited-Country :{count}</h2>
      </div>

      <div className="main">
        <div className="contner">
          {countriesLength.map(country => (
            <Country
              key={country.cca3.cca3}
              country={country}
              handleVisiteCount={handleVisiteCount}
              hendleCount={hendleCount}
              handleRemove={handleRemove}
            ></Country>
          ))}
        </div>
        <div className="scend">
          <div className="v">
            <h4>Visited-Country-name</h4>
            <button className='btn4' onClick={handleAllClear}>all-clear</button>
          </div>
          <div>
            {visitedCount.map(v => (
              <Visited
                v={v}
                key={v.cca3.cca3}
                handleRemove={handleRemove}
              ></Visited>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cuntries;