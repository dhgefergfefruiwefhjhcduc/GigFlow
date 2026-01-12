# GigFlow

A lightweight freelance marketplace (GigFlow) — full-stack project with an Express/MongoDB backend and a React + Vite + Tailwind frontend.

## Demo
- [Deployed link](https://gig-flow-frontend-phi.vercel.app/)
- [Github Repo](https://github.com/dhgefergfefruiwefhjhcduc/GigFlow)
- [Video](https://drive.google.com/file/d/1G5Zkb_1fw_xXRzmr8gicV0ix10jaXVkH/view?usp=drive_link)
## Features
- Post and browse gigs
- Place bids and hire freelancers
- User authentication (login/register)
- Owner view: see all gigs you posted (open and assigned)

## Tech stack
- Backend: Node.js, Express, MongoDB (Mongoose)
- Frontend: React, Vite, Tailwind CSS, Redux Toolkit
- Auth: JWT stored in cookies

## Repository layout
- `gigflow-backend/` — Express API, Mongoose models, and auth middleware
- `gigflow-frontend/` — React app, pages, components, and Tailwind styles

## Prerequisites
- Node.js (v16+ recommended)
- npm or Yarn
- MongoDB instance (local or Atlas)

## Setup & run
1. Clone the repository and open the workspace root.

Backend
```powershell
cd "D:\html course\gig_project\gigflow-backend"
npm install
# create a .env file (see example below)
npm run dev
```

Frontend
```powershell
cd "D:\html course\gig_project\gigflow-frontend"
npm install
npm run dev
```

### Backend .env example
```
PORT=4000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.mongodb.net/gigflow?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_here
```

## API (summary)
- `GET /api/gigs?search=&mine=true` — list gigs (use `mine=true` to return all gigs posted by the authenticated user)
- `POST /api/gigs` — create a gig (auth required)
- `GET /api/gigs/:id` — get gig details
- Auth routes: `/api/auth/*` for register/login/logout
- Bids routes: `/api/bids/*` for placing and managing bids

### New/Updated endpoints
- `GET /api/bids/me` — returns the current authenticated user's bids. Responses now include a populated `gig` object with `{ _id, title }` for convenience so the frontend can show gig titles without an extra lookup.
- `PATCH /api/bids/:bidId/hire` — unchanged behavior: marks the chosen bid as `hired`, sets other bids for the gig to `rejected`, and marks the gig `assigned`.

## Notes for submission
- Ensure `MONGO_URI` and `JWT_SECRET` are set in `.env`.
- Start the backend first so frontend API calls succeed.
- The frontend includes a `My gigs` toggle on the Gigs list — login to view all your posted gigs.

## Frontend changes
- New page: `My Bids` (`/my-bids`) — lists bids placed by the logged-in freelancer and shows per-bid status (`hired`, `rejected`, `pending`). The page prefers `b.gig.title` (populated by the backend) and falls back to the local gigs cache.
- Navbar: shows a `My Bids` link with small badges indicating counts of `hired` and `rejected` bids for the current user.
- Store updates (frontend):
	- `bidsSlice` now includes a `fetchMyBids` thunk and a `myBids` map keyed by `gigId`.
	- `hireBid` logic still updates bid statuses in the store.
- `GigsList` now displays per-gig status (`Open` / `Assigned`) and the gig card will show `Hired` or `Rejected` for the current user's bid when applicable.

## Notes and verification
- After pulling these changes, restart the backend and frontend:
```powershell
cd "D:\html course\gig_project\gigflow-backend"
npm run dev
cd "D:\html course\gig_project\gigflow-frontend"
npm run dev
```
- Verify in browser devtools Network tab that `GET /api/bids/me` returns an array of bids with `gig` populated (e.g., `{ _id, title }`). If not, ensure you are authenticated and the backend is running.
- If you prefer the backend to keep `gigId` as a flat string (instead of returning a populated object) I can normalize the response to include both `gigId` (string) and `gig` (object). This prevents accidental `[object Object]` issues in frontend code.

## Contributing
Fork and open a PR. For questions or changes, contact the author.

## License
MIT
