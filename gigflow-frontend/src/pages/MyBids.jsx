import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyBids } from "../store/bidsSlice";
import { Link } from "react-router-dom";
import { fetchGigs } from "../store/gigsSlice";

export default function MyBids() {
  const dispatch = useDispatch();
  const { myBids } = useSelector((s) => s.bids);
  const bidsArr = Object.values(myBids || {});
  const gigs = useSelector((s) => s.gigs.items);
  useEffect(() => {
    dispatch(fetchMyBids());
    if (!gigs || gigs.length === 0) dispatch(fetchGigs());
  }, [dispatch, gigs?.length]);

  // build a map for stable and fast lookup
  const gigsById = useMemo(() => {
    if (!gigs) return {};
    return gigs.reduce((m, g) => {
      m[String(g._id)] = g;
      return m;
    }, {});
  }, [gigs]);

  if (!bidsArr.length)
    return (
      <div>
        <h1 className="text-2xl font-semibold mb-4">My Bids</h1>
        <p className="text-sm text-muted">You haven't placed any bids yet.</p>
      </div>
    );

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">My Bids</h1>
      <div className="space-y-3">
        {bidsArr.map((b) => {
          const gig = gigsById[String(b.gigId)];
          return (
            <Link
              key={b._id}
              to={`/gigs/${String(b.gig?._id || b.gigId)}`}
              className="block bg-white border border-gray-200 rounded-lg p-3 hover:shadow-subtle"
            >
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-sm text-muted">Gig</div>
                      <div className="font-medium">{b.gig?.title || (gig ? gig.title : (gigs && gigs.length === 0 ? "Loading..." : "#"))}</div>
                  <div className="text-sm text-gray-600">${b.price} • {b.message}</div>
                </div>
                <div>
                  {b.status === "hired" && (
                    <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">Hired</span>
                  )}
                  {b.status === "rejected" && (
                    <span className="px-2 py-1 rounded-full text-xs bg-red-100 text-red-800">Rejected</span>
                  )}
                  {b.status === "pending" && (
                    <span className="px-2 py-1 rounded-full text-xs bg-gray-100 text-muted">Pending</span>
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
