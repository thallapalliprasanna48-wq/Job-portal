import { useState } from "react";
import Dashboard from "./components/Dashboard/Dashboard";
import Login from "./components/Login/Login";

import "./App.css";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(true);


  if (!isLoggedIn) {
    return <Login setIsLoggedIn={setIsLoggedIn} />;
  }


  return (
    <>
      <Dashboard />
    </>
  );
}

export default App;