import { useContext } from "react"
import { ThemeDataContext } from "../context/ThemeContext"


const Section2 = () => {
    const [theme,setTheme] = useContext(ThemeDataContext)

    
  return (
    <div>
    <h1>
Section2
    </h1>
{theme}
    </div>
  )
}

export default Section2