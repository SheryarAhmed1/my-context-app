import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState("Light");

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === "Light" ? "Dark" : "Light"));
    };

    return (
        <ThemeContext value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}
