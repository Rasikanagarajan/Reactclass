import React, { useState } from "react";
import Child from "./childp"; 
import { ThemeContext } from "./ThemeContext";  

export default function Contextp() {
  const [theme, setTheme] = useState("light");  

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <Child />
    </ThemeContext.Provider>
  );
}
