import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosClient from "../api/axiosClient";

// options: { search?: string, mine?: boolean }
export const fetchGigs = createAsyncThunk("gigs/fetch", async (options = {}) => {
  const params = {};
  if (typeof options === "string") params.search = options;
  else {
    if (options.search) params.search = options.search;
    if (options.mine) params.mine = true;
  }

  const res = await axiosClient.get("/gigs", { params });
  return res.data;
});

export const createGig = createAsyncThunk("gigs/create", async (data) => {
  const res = await axiosClient.post("/gigs", data);
  return res.data;
});

const gigsSlice = createSlice({
  name: "gigs",
  initialState: { items: [], status: "idle" },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGigs.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = "succeeded";
      })
      .addCase(createGig.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      });
  }
});

export default gigsSlice.reducer;
