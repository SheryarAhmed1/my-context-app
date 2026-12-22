import {createContext, useContext, useState } from 'react';

const CityContext = createContext();

export function LocationProvider({ children}) {
    const [location, setLocation] = useState('Rawalpindi');

    const changeLocation = () => {
        setLocation((prevLocation) => (prevLocation === 'Rawalpindi' ? 'Islamabad' : 'Rawalpindi'));
    };
    return (
        <CityContext value={{ location, changeLocation }}>
            {children}
        </CityContext>
    )
}

export function useLocation() {
    return useContext(CityContext);
}