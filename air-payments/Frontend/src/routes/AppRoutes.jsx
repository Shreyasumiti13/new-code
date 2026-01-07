import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Dashboard from "../pages/Dashboard";
import PendingQueriesPage from "../pages/PendingQueriesPage";
import SolvedQueriesPage from "../pages/SolvedQueriesPage";
import ApiSetting from "../pages/ApiSetting";
import Profile from "../pages/Profile"; // <-- new import

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout wrapper */}
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/solved-queries" element={<SolvedQueriesPage />} />
          <Route path="/api-setting" element={<ApiSetting />} />
          <Route path="/profile" element={<Profile />} /> {/* <-- new route */}
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
