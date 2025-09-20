
import { Suspense } from 'react';
import './App.css'
import Cuntries from './countries/Cuntries'

function App() {

  const countriesData = fetch('https://openapi.programming-hero.com/api/all').then(res => res.json());
  
 
  
  return (
    <>
      <Suspense fallback={<h3>loding...</h3>}>
        <Cuntries countriesData={countriesData}></Cuntries>
      </Suspense>
    </>
  );
}

export default App
