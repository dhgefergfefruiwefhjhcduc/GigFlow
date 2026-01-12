import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axiosClient from "../api/axiosClient";
import { logoutSuccess } from "../store/authSlice";
import { fetchMyBids } from "../store/bidsSlice";

export default function Navbar() {
  const { user } = useSelector((s) => s.auth);
  const bids = useSelector((s) => s.bids);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await axiosClient.post("/auth/logout");
    dispatch(logoutSuccess());
    navigate("/login");
  };

  // fetch user's bids for counts/badges
  useEffect(() => {
    if (user) dispatch(fetchMyBids());
  }, [dispatch, user]);

  const myBidsArr = Object.values(bids.myBids || {});
  const hiredCount = myBidsArr.filter((b) => b.status === "hired").length;
  const rejectedCount = myBidsArr.filter((b) => b.status === "rejected").length;

  return (
    <nav className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-gray-200">
      <div className="max-w-5xl mx-auto flex justify-between items-center px-4 py-3">
        <Link to="/gigs" className="font-semibold text-lg tracking-tight text-brand">
        <img src="/logo.png" alt="GigFlow Logo" className="inline h-6 mr-2" />
          <span className="text-brand text-[#0e1731]">Gig</span><span className="text-brand text-[#10d1a1]">Flow</span>
        </Link>
        <div className="flex gap-4 items-center">
          {user && (
            <>
              <Link to="/gigs/new" className="text-muted">Post Gig</Link>
              <Link to="/my-bids" className="text-muted flex items-center gap-2">
                My Bids
                <span className="flex items-center gap-1">
                  {hiredCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-800">{hiredCount}</span>
                  )}
                  {rejectedCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-xs bg-red-100 text-red-800">{rejectedCount}</span>
                  )}
                </span>
              </Link>
              <span className="text-sm text-muted">{user.name}</span>
              <button onClick={handleLogout} className="text-sm text-danger hover:underline">
                Logout
              </button>
            </>
          )}
          {!user && (
            <>
              <Link to="/login" className="text-muted">Login</Link>
              <Link to="/register" className="text-muted">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
