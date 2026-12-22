import { useLocation } from "./Context"

const GrandChild = () => {
    const { location, changeLocation } = useLocation();

    return (
        <div>
            <h3>I live in {location}!</h3>
            <button
                className="bg-blue-500 rounded text-white font-bold px-2 py-1 m-5 active:scale-95"
                onClick={changeLocation}>Toggle City</button>

        </div>
    )
}

export default GrandChild