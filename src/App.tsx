import './App.css'
import SearchForm from './components/SearchForm.tsx'
import {getCountry} from "./services/countryApi.ts";
import {useState} from "react";
import type {Country} from "./types/country.ts"
import CountryCard from "./components/CountryCard.tsx"


function App() {

    const [country, setCountry] = useState<Country | null>(null);

  const handleSearch = async (countryName:string) =>{
      const data = await getCountry(countryName);

      setCountry(data[0]);



  }


  return (
    <div>
      <div>
        <h1> Country Explorer</h1>
      </div>

      <SearchForm onSearch={handleSearch}/>

       {country && <CountryCard country={country} />}

    </div>
  );
}

export default App
