import React, { useContext } from 'react'
import { ThemeDataContext } from '../context/ThemeContext'



const Footer = () => {
    const [theme, setTheme] = useContext(ThemeDataContext)
  return (
    <div>
    <h1>Footer</h1>

    {theme}

    </div>
  )
}

export default Footer