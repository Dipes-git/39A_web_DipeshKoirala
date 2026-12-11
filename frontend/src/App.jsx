
import Home from "./pages/Home";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./Routes/ProtectedRoute";
import Dashboard from "./pages/dashboard";
import GuestRoute from "./Routes/GuestRoute";

import {useEffect} from "react";
import {api} from "./api/client";

export default function App() {
  useEffect(() => {
    api("/health")
      .then(console.log)
      .catch(console.error);
  }, []);

  return(
    <Routes>  
      <Route element={<Layout/>}>
        <Route path="/" element={<Home/>}/>
        <Route element={<GuestRoute/>}>
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
        </Route>
        <Route element={<ProtectedRoute/>}>
          <Route path="/dashboard" element={<Dashboard/>}/>
        </Route>
        <Route path="*" element={<NotFound/>}/>
         
      </Route>
    </Routes>
  );
    

}
