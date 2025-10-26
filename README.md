# PUC Student Dashboard


Simple front-end that authenticates a student using the provided PUC APIs and shows their profile.


## Files
- `index.html` — main page with login and dashboard sections
- `css/styles.css` — basic responsive styles
- `js/api.js` — API helper (get programs, login, get_auth)
- `js/login.js` — login UI logic
- `js/dashboard.js` — dashboard logic


## How to run
1. Place the files in a folder (maintain structure above).
2. Serve with a static server (recommended):
- Python: `python -m http.server 8000` and open `http://localhost:8000`
- Or `npx serve` or any static host.


**Note about CORS:** The API server must allow requests from your origin. If you see CORS errors in the browser console, either:
- Serve the files from a server allowed by the API, or
- Use a simple proxy (only for testing), or
- Use a local development proxy (e.g. in Node/Express) that forwards requests to the API.


## Security notes
- JWT is stored in `localStorage` for simplicity (acceptable for a small test app). For production prefer HttpOnly cookies.
- Do not commit real credentials to public repos.


## What to adjust
- The code guesses field names from the API response. If the real API uses different keys (e.g., `program_id`, `program_name`, nested objects), update `login.js` and `dashboard.js` mapping accordingly.


## Submission
Zip the folder or push to GitHub and share the link.