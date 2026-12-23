
import { lazy,Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";

//Here now we use routing properly.
//uing Routes and Route from "react-router-dom"
import { useEffect } from "react";
import { api } from "./api/client";
import ProtectedRoute from "./Routes/ProtectedRoute";
import Dashboard from "./pages/dashboard";
import GuestRoute from "./Routes/GuestRoute";
import Students from "./pages/Students";
import RoleRoute from "./Routes/RoleRoute";
import AdminUsers from "./pages/AdminUsers";
import Home from "./pages/Home";
const Profile = lazy(()=> import("./pages/Profile"))
export default function App() {
  useEffect(() => {
    api("/health").then(console.log).catch(console.error);
  }, []);

  return (
    <Suspense fallback={<p className="p-10 text-center text-slate-600">Loading Page...</p>}>
    <Routes>
      <Route element={<Layout />}>
        {/* Yo jun path xa naam Home vako yo sable herna pauxa so yesma kunaii kisim ko protection chahidaina */}
        <Route path="/" element={<Home />} />
        {/* Login ra register guest haru ko lagi ho athawa possible users ko lagi, athawa yesto user jasko token invalid vako xa */}
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/profile" element={<Profile />} />
          <Route element={<RoleRoute roles={["admin"]} />}>
            <Route path="/admin/users" element={<AdminUsers />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    </Suspense>
  );
}
