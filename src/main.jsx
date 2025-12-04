import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./auth/AuthContext";
import RequireAuth from "./auth/RequireAuth";

import Layout from "./components/Layout";
import Login from "./pages/Login";
import Search from "./pages/Search";
import MyList from "./pages/MyList";
import AdminUsers from "./pages/AdminUsers";
import AdminUserList from "./pages/AdminUserList";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route path="/" element={<RequireAuth><Layout /></RequireAuth>}>
            <Route index element={<Navigate to="/search" replace />} />
            <Route path="search" element={<Search />} />
            <Route path="my-list" element={<MyList />} />

            <Route path="admin/users" element={<AdminUsers />} />
            <Route path="admin/users/:id/list" element={<AdminUserList />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
);
