# Item Manager MERN Application — Lab Test Starter

## Student Details
- **Name:** Your Name
- **Student ID:** Your ID

## Lab Test Tasks
| Task | Description | Marks |
|---|---|---|
| Task 01 | Project setup & local verification | 10 |
| Task 02 | Add **Discount Percentage** field (model + form + home page display) | 30 |
| Task 03 | Push to public GitHub repository | 10 |
| Task 04 | Deploy backend (Railway/Render) + frontend (Vercel/Netlify) | 45 |
| | Submission document quality | 5 |

## Task 02 — What You Need to Add
- `discountPercentage` — Number field (0–100)
- Show it on the **Add Item** form
- Show it on the **Home** page alongside other item details

## Project Structure
```
item-manager/
├── backend/
│   ├── models/Item.js
│   ├── routes/itemRoutes.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── AddItem.jsx
    │   │   └── ItemList.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Local Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Add your MongoDB connection string to .env
npm run dev
# Runs on http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
# Runs on http://localhost:5173
```

## Vercel Deployment Settings (Frontend)
| Field | Value |
|---|---|
| Root Directory | item-manager/frontend |
| Framework | Vite |
| Build Command | npm run build |
| Output Directory | dist |
| Env Variable | VITE_API_URL = https://your-backend.up.railway.app/api |

## Submission Document Checklist
- [ ] Student Name & ID
- [ ] GitHub Repository Link(s)
- [ ] Screenshot — existing Add Item page (local)
- [ ] Screenshot — existing Home page (local)
- [ ] Screenshot — updated Add Item page with Discount Percentage (local)
- [ ] Screenshot — updated Home page showing Discount Percentage (local)
- [ ] Frontend Live URL
- [ ] Backend Live URL
- [ ] Brief deployment notes
