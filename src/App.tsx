import { createContext, useState } from 'react';
import './App.css'
import UserProfile from './part1/UserProfile';

export const UserContext = createContext<string>("");

function App() {
  const [username, setUsername] = useState("Alice");

  return (
    <>
    <UserContext.Provider value={username}>
      <UserProfile />
    </UserContext.Provider>
    </>
  )
}

export default App
