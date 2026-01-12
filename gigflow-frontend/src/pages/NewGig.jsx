import { useState } from "react";
import { useDispatch } from "react-redux";
import { createGig } from "../store/gigsSlice";
import { useNavigate } from "react-router-dom";

export default function NewGig() {
  const [form, setForm] = useState({ title: "", description: "", budget: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(
      createGig({ ...form, budget: Number(form.budget) })
    );
    if (createGig.fulfilled.match(res)) navigate("/gigs");
  };

  return (
    <div className="max-w-md mx-auto card p-6">
      <h1 className="text-2xl font-bold mb-4">Post a Gig</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          className="border p-2"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <textarea
          className="border p-2"
          placeholder="Description"
          rows="4"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          className="border p-2"
          placeholder="Budget"
          type="number"
          value={form.budget}
          onChange={(e) => setForm({ ...form, budget: e.target.value })}
        />
        <button className="bg-brand text-white py-2 rounded-md">Create</button>
      </form>
    </div>
  );
}
