import React, { createContext, useContext, useState } from "react";

// Create Context
const AppContext = createContext();

// Provider
export const AppProvider = ({ children }) => {
  const [state, setState] = useState({
    user: null,
    theme: "light",
  });
  const [dialog, setdialog] = useState(false)
  const [review, setreview] = useState("Published")
  const [sidebar, setsidebar] = useState("Profile")
  const [count, setcount] = useState(false)
  const [category, setcategory] = useState(false)
  const [catname, setcatname] = useState("")
  const [select, setselect] = useState(1)
  const [get, setget] = useState(false)
  return (
    <AppContext.Provider value={{ state, setState ,dialog,setdialog,review,setreview,sidebar,setsidebar,count,setcount,category,setcategory,catname,setcatname,select,setselect,get,setget}}>
      {children}
     
    </AppContext.Provider>
  );
};

// Custom Hook
export const useAppContext = () => useContext(AppContext);
