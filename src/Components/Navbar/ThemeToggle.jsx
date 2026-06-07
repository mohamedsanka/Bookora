import {FiSun, FiMoon} from "react-icons/fi"

const ThemeToggle = ({dark, setDark}) => {
return (
    <button
    onClick={() => setDark(!dark)}     style={{
        background: "transparent",
        border: "none",
        cursor: "pointer",
        fontSize: "16px",
    }} >
   {dark ? <FiSun size={24} color='orange' /> : <FiMoon size={24} />}
    </button>
)
}
export default ThemeToggle

