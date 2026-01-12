import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchGigs } from "../store/gigsSlice";
import { fetchMyBids } from "../store/bidsSlice";
import { Link } from "react-router-dom";

export default function GigsList() {
  const dispatch = useDispatch();
  const { items } = useSelector((s) => s.gigs);
  const { user } = useSelector((s) => s.auth);
  const bids = useSelector((s) => s.bids);
  const [search, setSearch] = useState("");
  const [mine, setMine] = useState(false);

  useEffect(() => {
    dispatch(fetchGigs({ search: "", mine: false }));
  }, [dispatch]);

  useEffect(() => {
    if (user) dispatch(fetchMyBids());
  }, [dispatch, user]);

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(fetchGigs({ search, mine }));
  };

  const toggleMine = () => {
    const next = !mine;
    setMine(next);
    if (next) dispatch(fetchGigs({ search, mine: true }));
    else dispatch(fetchGigs({ search, mine: false }));
  };

  return (
    <div>
      <h1 className="text-3xl font-semibold mb-2">Discover gigs</h1>
    <p className="text-sm text-muted mb-4">
      Browse open projects and place bids as a freelancer.
    </p>

    <div className="flex items-center justify-between mb-4">
      <form onSubmit={handleSearch} className="flex gap-2 flex-1 mr-4">
      <input
        className="flex-1 bg-white border border-gray-200 rounded-md px-3 py-2 text-sm
                   focus:outline-none focus:ring-2 focus:ring-brand"
        placeholder="Search gigs by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button className="bg-brand hover:bg-brand-700 text-white text-sm px-4 rounded-md">
        Search
      </button>
      </form>

      <div className="flex items-center gap-3">
        {user ? (
          <label className="flex items-center gap-2 text-sm text-muted">
            <input type="checkbox" checked={mine} onChange={toggleMine} />
            My gigs
          </label>
        ) : (
          <p className="text-sm text-muted">Login to view your gigs</p>
        )}
      </div>
    </div>

<div className="grid sm:grid-cols-2 gap-4">
  {items.map((gig) => {
    const myBid = bids.myBids?.[gig._id];
    const myStatus = myBid ? myBid.status : null;

    return (
    <Link
      key={gig._id}
      to={`/gigs/${gig._id}`}
      className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-subtle hover:-translate-y-0.5 transition flex flex-col justify-between"
    >
      <div>
        <h2 className="font-semibold text-lg mb-1">{gig.title}</h2>
        <p className="text-sm text-gray-600 line-clamp-2">{gig.description}</p>
      </div>
        <div className="mt-3 flex justify-between items-center text-sm">
          <span className="text-brand font-semibold">${gig.budget}</span>
          <div className="flex items-center gap-2">
            {myStatus === "hired" && (
              <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">Hired</span>
            )}
            {myStatus === "rejected" && (
              <span className="px-2 py-1 rounded-full text-xs bg-red-100 text-red-800">Rejected</span>
            )}
            {myStatus === "pending" && (
              <span className="px-2 py-1 rounded-full text-xs bg-gray-100 text-muted">Pending</span>
            )}
            {!myStatus && (
              <span className="px-2 py-1 rounded-full text-xs bg-gray-100 text-muted">
                {gig.status === "open" ? "Open" : "Assigned"}
              </span>
            )}
          </div>
        </div>
    </Link>
    );
  })}
</div>

    </div>
  );
}
