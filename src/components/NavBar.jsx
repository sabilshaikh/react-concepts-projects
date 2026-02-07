import React, { useContext } from 'react'
import { ThemeDataContext } from '../context/ThemeContext';
const NavBar = () => {
    const [theme,setTheme] =  useContext(ThemeDataContext)

    
  return (
    <div className='nav'>
    <h1>NavBar</h1>
{theme}
       <button onClick={()=>{
    if(theme == "light"){
        setTheme("dark")
    }else{
        setTheme("light")
    }
       }}>change theme</button>
    </div>
  )
}

export default NavBar