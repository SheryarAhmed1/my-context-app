import { useContext } from "react";
import { CityContext, CountryContext } from "./CityContext"

const GrandChild = () => {

    const { city, setCity } = useContext(CityContext);
    const country = useContext(CountryContext);
    return (
        <div>
            <h3>I live in {city}, {country}!</h3>
            <button onClick={() => setCity('Rawalpindi')}>Change City</button>

        </div>
    )
}

export default GrandChild