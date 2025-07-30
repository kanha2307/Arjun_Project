import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./screens/Home";

import Login from "./screens/Login";
import Signup from "./screens/signup";
import Homepage from "./screens/Homepage";
import keycloak from "./keycloack";
import Bubbleshoot from "./screens/Bubbleshoot";
const App = () => {
  // const [authenticated, setAuthenticated] = useState(false);
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   // Only initialize if not already authenticated
  //   if (!keycloak.authenticated) {
  //     keycloak
  //       .init({ onLoad: "login-required" }) // or "check-sso" for silent login
  //       .then((auth) => {
          
          
  //         setAuthenticated(auth);
  //         setLoading(false);
  //       })
  //       .catch((err) => {
  //         console.error("Keycloak init failed", err);
  //         setLoading(false);
  //       });
  //   } else {
  //     setAuthenticated(true);
  //     setLoading(false);
  //   }
  // }, []);

  // if (loading) return <div>Loading...</div>;
  // if (!authenticated) return <div>Not authenticated</div>;
  return (
   
     <BrowserRouter>
      <Routes>
        <Route path="/home" element={<Home/>}/>
        <Route path="/signup" element={<Signup/>}  />
        <Route path="/login" element={<Login/>}/>
        <Route path="/homepage" element={<Homepage />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="/" element={<Bubbleshoot/>} /> 
      </Routes>
    </BrowserRouter>
  )
};

export default App;
