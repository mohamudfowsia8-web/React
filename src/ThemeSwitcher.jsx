import { useState, UseState } from "react";

function ThemeToggle () {
    const [darkMode, setDarkMODE] = useState(false);

    const toggleTheme =() => {
        setDarkMODE(!darkMode);

    };
    const appStyles = {
        backgroundColor: darkMode ? "#222" :"#f4f4f4",
        color: darkMode ? "fff" : "#000",
        padding: "2rem",
        textAlign: "center",
        borderRadius: "10PX",

    };
    return (
        <div style={appStyles}>
            <h2>{darkMode ? "Dark Mode" : "Light Mode"}</h2>
            <button onClick={toggleTheme}>
                switch to {darkMode ? "Light" : "Dark"} Mode
            </button>

            </div>

            
    );


}
export default ThemeToggle;