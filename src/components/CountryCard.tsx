import type { Country } from "../types/country.ts";

type CountryCardProps ={
    country: Country,
}

function CountryCard ({country,}: CountryCardProps){

    return(
        <div>
            <p>
                name: {country.name.common}
            </p>
            <div>
                flag: <img src={country.flags.png} alt="Флаг Японии" />
            </div>
            <p>
                capital: {country.capital}
            </p>
            <p>
                region: {country.region}
            </p>
            <p>
                population: {country.population}
            </p>
        </div>
                )
                }

                export default CountryCard;