import "./styles.css";
import { createContext, useContext, useState } from "react";

const startingTheme = localStorage.getItem("theme");
const ThemeContext = createContext(!startingTheme ? "light" : startingTheme);

const ChildYounger = () => {
    const theme = useContext(ThemeContext);
    const classes = theme === "light" ? "child-card" : "child-card child-card--dark"

    return (
        <div className={classes}>
            <h2>Title</h2>
            <p>child card text</p>
        </div>
    )
}

const ChildOlder = ({ setTheme }: { setTheme: React.Dispatch<React.SetStateAction<string>> }) => {
    const theme = useContext(ThemeContext);
    const classes = theme === "light" ? "child-card" : "child-card child-card--dark";

    const handleThemeSwitch = () => {
        setTheme(curTheme => {
            const next = curTheme === 'light' ? 'dark' : 'light'
            localStorage.setItem('theme', next);
            return next
        });
    }

    return (
        <div className={classes}>
            <h2>Title</h2>
            <button type="button" onClick={handleThemeSwitch}>Switch Theme</button>
        </div>
    )
}

const UseContextTheme = () => {
    const [theme, setTheme] = useState(useContext(ThemeContext));

    return (
        <ThemeContext value={theme}>
            <h2>1.1. useContext — Тёмная/светлая тема</h2>
            <ChildYounger />
            <ChildOlder setTheme={setTheme} />
        </ThemeContext>
    );
}

export default UseContextTheme;