import React from 'react'
import { useState,createContext } from 'react'

export const ThemeChanel= createContext();

export const ThemeContext = ({ children }) => {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };
    

  return (
   
<ThemeChanel.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeChanel.Provider>


  )
}

export default ThemeContext