import ThemeToggle from "./ThemeToggle"
import './navbar.styles.css'


const Navbar = ({dark, setDark, colors}) => {
return (
  
         <header
    className="navbar"
    style={{ borderBottom: `1px solid ${colors.border}` }} >
        <div className="navbar-inner">
            <h1 
            style={{
                fontFamily: 'Poppins' ,
                fontWeight: '400',
                color: colors.text,
            }}>Bookora</h1> </div>

              <div className="navbar-actions"> 
       
        <ThemeToggle dark={dark} setDark={setDark} colors={colors} /> 
        </div>
</header>

    )
}




export default Navbar

