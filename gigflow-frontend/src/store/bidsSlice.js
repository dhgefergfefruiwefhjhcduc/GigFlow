import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosClient from "../api/axiosClient";

export const fetchBids = createAsyncThunk("bids/fetch", async (gigId) => {
  const res = await axiosClient.get(`/bids/${gigId}`);
  return { gigId, bids: res.data };
});

export const createBid = createAsyncThunk("bids/create", async (data) => {
  const res = await axiosClient.post("/bids", data);
  return res.data;
});

export const hireBid = createAsyncThunk("bids/hire", async (bidId) => {
  const res = await axiosClient.patch(`/bids/${bidId}/hire`);
  return res.data.bid;
});

export const fetchMyBids = createAsyncThunk("bids/fetchMy", async () => {
  const res = await axiosClient.get("/bids/me");
  return res.data;
});

const bidsSlice = createSlice({
  name: "bids",
  initialState: { byGig: {}, myBids: {} },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBids.fulfilled, (state, action) => {
        state.byGig[action.payload.gigId] = action.payload.bids;
      })
      .addCase(createBid.fulfilled, (state, action) => {
        const bid = action.payload;
        if (!state.byGig[bid.gigId]) state.byGig[bid.gigId] = [];
        state.byGig[bid.gigId].unshift(bid);
      })
      .addCase(hireBid.fulfilled, (state, action) => {
        const hired = action.payload;
        const list = state.byGig[hired.gigId];
        if (!list) return;
        list.forEach((b) => {
          if (b._id === hired._id) b.status = "hired";
          else b.status = "rejected";
        });
      });

    builder.addCase(fetchMyBids.fulfilled, (state, action) => {
      state.myBids = {};
      action.payload.forEach((b) => {
        state.myBids[b.gigId] = b;
      });
    });
  }
});

export default bidsSlice.reducer;
