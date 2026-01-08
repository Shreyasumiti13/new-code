import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import PendingQueriesPage from "../pages/PendingQueriesPage";
import SolvedQueriesPage from "../pages/SolvedQueriesPage";
import ApiSetting from "../pages/ApiSetting";
import Profile from "../pages/Profile";
import Transactions from "../pages/Transactions";
import SettlementHistory from "../pages/SettlementHistory";
import TransactionDetails from "../pages/TransactionDetails";
import TwoFactorAuth from "../pages/TwoFactorAuth";
import SettlementStatus from "../pages/SettlementStatus";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login (NO layout) */}
        <Route path="/login" element={<Login />} />

        {/* Layout wrapper */}
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/solved-queries" element={<SolvedQueriesPage />} />
          <Route path="/api-setting" element={<ApiSetting />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/transactions/:transactionId" element={<TransactionDetails />} />
          <Route path="/settlement-history" element={<SettlementHistory />} />
            <Route path="/settlement-status" element={<SettlementStatus />} />

          {/* ✅ 2FA INSIDE DASHBOARD */}
          <Route path="/2fa" element={<TwoFactorAuth />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
