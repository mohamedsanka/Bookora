import { useState } from "react"
import Navbar from "./Components/Navbar/Navbar"
import Footer from "./Components/Footer.jsx"
import Hero from "./Components/Hero.jsx"
import Books from "./Components/Books/Books.jsx"






const Bookora = ({list}) => {

    const [dark, setDark] = useState(false)

    const theme = {
        light: {
         bg: '#f9f9f9',
         text:'#1a1c1c',
         border: '#e2e2e2'
        },
          dark: {
         bg: '#111212',
         text:'#e8e8e8',
         border: '#e2e2e2'
        } 
    }

    const colors = dark ? theme.dark : theme.light
return (
    
    <div style={{background: colors.bg, minHeight:"100vh"}}>

    <Navbar dark={dark} setDark={setDark} colors={colors} /> 
    <Hero dark={dark} setDark={setDark} colors={colors}/>

    <Books list = {list} dark={dark} setDark={setDark} colors={colors} />
    <Footer colors = {colors} />
  

    </div>

)
   
}



export default Bookora





