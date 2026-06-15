export async function getCountry(countryName:string){
    const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}`);

    return response.json();
}

