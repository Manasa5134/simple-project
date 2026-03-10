import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./Components/Home";
import Form from "./Components/Form";
import Register from "./Components/Register";
import Index from "./Components/Index";
import Update from "./Components/Update";
import End from "./Components/End";

import DealerDashboard from "./Components/Dealer/DealerDashboard";
import DealerProducts from "./Components/Dealer/DealerProducts";
import PlaceOrder from "./Components/Dealer/PlaceOrder";
import ConfirmOrder from "./Components/Dealer/ConfirmOrder";
import DealerOrders from "./Components/Dealer/DealerOrders";

import AdminDashboard from "./Components/Admin/AdminDashboard";
import AdminIdeas from "./Components/Admin/AdminIdeas";
import AdminOrders from "./Components/Admin/AdminOrders";
import RoleProtectedRoute from "./Components/RoleProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>

        {/* 🌐 Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Form />} />
        <Route path="/register" element={<Register />} />
        <Route path="/index" element={<Index />} />

        <Route
          path="/update/:id"
          element={
            <RoleProtectedRoute allowedRoles={["user"]}>
              <Update />
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/end"
          element={
            <RoleProtectedRoute allowedRoles={["user"]}>
              <End />
            </RoleProtectedRoute>
          }
        />

        {/* 🧑‍💼 DEALER (UNPROTECTED ENTRY) */}
        <Route path="/dealer/dashboard" element={<DealerDashboard />} />

        <Route
          path="/dealer/products"
          element={
            <RoleProtectedRoute allowedRoles={["dealer"]}>
              <DealerProducts />
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/dealer/order"
          element={
            <RoleProtectedRoute allowedRoles={["dealer"]}>
              <PlaceOrder />
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/dealer/confirm"
          element={
            <RoleProtectedRoute allowedRoles={["dealer"]}>
              <ConfirmOrder />
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/dealer/orders"
          element={
            <RoleProtectedRoute allowedRoles={["dealer"]}>
              <DealerOrders />
            </RoleProtectedRoute>
          }
        />

        <Route path="/admin/ideas" element={<AdminIdeas />} />

        {/* 🛠️ ADMIN (UNPROTECTED ENTRY) */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />

        <Route
          path="/admin/orders"
          element={
            <RoleProtectedRoute allowedRoles={["admin"]}>
              <AdminOrders />
            </RoleProtectedRoute>
          }
        />

      </Routes>
    </Router>
  );
}

export default App;
