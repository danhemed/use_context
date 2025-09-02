import React, { useState, createContext } from 'react'
import Content from './Content';
import Footer from './Footer';

export const ThemeContext = createContext('light');

export default function Header() {
  const [theme, setTheme] = useState('light');

  function toggle() {
    if (theme === 'light') {
      setTheme('dark')
    }
    if (theme === 'dark') {
      setTheme('light')
    }
  }
  return (
    <>
      <div>Header</div>
      <button onClick={() => toggle()}>Toggle</button>
      <ThemeContext value={theme}>
        <Content/>
        <Footer/>
      </ThemeContext>
    </>
  )
}
