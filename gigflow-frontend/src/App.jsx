import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import GigsList from "./pages/GigsList";
import NewGig from "./pages/NewGig";
import GigDetails from "./pages/GigDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import MyBids from "./pages/MyBids";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />
      <div className="max-w-4xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<Navigate to="/gigs" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/gigs/new"
            element={
              <ProtectedRoute>
                <NewGig />
              </ProtectedRoute>
            }
          />

          <Route path="/gigs" element={<GigsList />} />
          <Route path="/gigs/:id" element={<GigDetails />} />
          <Route
            path="/my-bids"
            element={
              <ProtectedRoute>
                <MyBids />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </div>
  );
}
