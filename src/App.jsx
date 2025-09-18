import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./screens/Home";

import Login from "./screens/Login";
import Signup from "./screens/signup";
import Homepage from "./screens/Homepage";
import keycloak from "./keycloack";
import Bubbleshoot from "./screens/Bubbleshoot";
import Reviews from "./screens/Reviews";
import Profile from "./screens/Profile";
import Published from "./screens/Published";
import Card2 from "./components/Card2";
import Blogs from "./screens/Blogs";
import Dashboard from "./screens/Dashboard";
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
   
     <BrowserRouter basename="/Arjun_Project">
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/signup" element={<Signup/>}  />
        <Route path="/login" element={<Login/>}/>
        <Route path="/homepage" element={<Homepage />} />
       <Route path="/reviews" element={<Reviews/>}/>
        <Route path="/bubble" element={<Bubbleshoot/>} /> 
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/published" element={<Published/>}/>
        <Route path="/card" element={<Card2/>}/>
        <Route path="/blogs" element={<Blogs/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
      </Routes>
    </BrowserRouter>
  )
};

export default App;
