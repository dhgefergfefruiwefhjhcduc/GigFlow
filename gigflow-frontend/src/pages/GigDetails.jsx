import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import { useSelector, useDispatch } from "react-redux";
import { fetchBids, createBid, hireBid } from "../store/bidsSlice";

export default function GigDetails() {
  const { id } = useParams();
  const [gig, setGig] = useState(null);
  const [message, setMessage] = useState("");
  const [price, setPrice] = useState("");
  const { user } = useSelector((s) => s.auth);
  const bidsByGig = useSelector((s) => s.bids.byGig[id] || []);
  const dispatch = useDispatch();

  useEffect(() => {
    axiosClient.get(`/gigs/${id}`).then((res) => setGig(res.data));
  }, [id]);

  useEffect(() => {
    if (gig && user && String(gig.ownerId) === String(user.id)) {
      dispatch(fetchBids(gig._id));
    }
  }, [gig, user, dispatch]);

  if (!gig) return <p>Loading...</p>;

  const isOwner = user && String(gig.ownerId) === String(user.id);

  const handleBidSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;
    const res = await dispatch(
      createBid({ gigId: gig._id, message, price: Number(price) })
    );
    if (createBid.fulfilled.match(res)) {
      setMessage("");
      setPrice("");
    }
  };

  const handleHire = async (bidId) => {
    dispatch(hireBid(bidId));
    const res = await dispatch(hireBid(bidId));
  if (hireBid.fulfilled.match(res)) {
    // mark gig as assigned in local state
    setGig((prev) => ({ ...prev, status: "assigned" }));
  }
  };

  return (
    <div className="card border border-gray-200 rounded-xl p-6">
      <div className="flex justify-between items-start gap-4 mb-4">
        <div>
          <h1 className="text-2xl font-semibold mb-2">{gig.title}</h1>
          <p className="text-sm text-gray-600 mb-2 whitespace-pre-line">
            {gig.description}
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted">Budget</p>
          <p className="text-xl font-semibold text-brand">${gig.budget}</p>
          <span
            className={`inline-flex mt-2 px-2 py-1 rounded-full text-xs ${
              gig.status === "open"
                ? "bg-green-50 text-green-700 border border-green-100"
                : "bg-orange-50 text-orange-700 border border-orange-100"
            }`}
          >
            {gig.status.toUpperCase()}
          </span>
        </div>
      </div>

      {user && !isOwner && gig.status === "open" && (
        <div className="mb-6">
          <h2 className="font-semibold mb-2">Place a Bid</h2>
          <form onSubmit={handleBidSubmit} className="flex flex-col gap-2">
            <textarea
              className="border border-gray-200 p-2 rounded-md bg-white text-sm placeholder:text-muted"
              placeholder="Message"
              rows="3"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <input
              className="border border-gray-200 p-2 rounded-md bg-white text-sm placeholder:text-muted"
              type="number"
              placeholder="Your price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
            <button className="bg-brand text-white py-2 px-3 rounded-md hover:bg-brand-700">Submit Bid</button>
          </form>
        </div>
      )}

      {isOwner && (
        <div>
          <h2 className="font-semibold mb-2">Bids</h2>
          {bidsByGig.length === 0 && <p>No bids yet.</p>}
          <div className="flex flex-col gap-3">
            {bidsByGig.map((bid) => (
              <div
                key={bid._id}
                className="border border-gray-200 p-3 flex justify-between items-center rounded-md bg-white"
              >
                <div>
                  <p className="text-sm">{bid.message}</p>
                  <p className="text-sm">
                    Price: <span className="font-semibold">${bid.price}</span>
                  </p>
                  <p className="text-xs">
                    Status: <span className="font-semibold">{bid.status}</span>
                  </p>
                </div>
                {gig.status === "open" && bid.status === "pending" && (
                  <button
                    onClick={() => handleHire(bid._id)}
                    className="bg-brand text-white px-3 py-1 text-sm rounded-md hover:opacity-95"
                  >
                    Hire
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
