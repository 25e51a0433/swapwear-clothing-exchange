
# SwapWear - Clothing Exchange & Swap Marketplace

**Developed / Published By:** Mohammed Abdul Subur

## Technology Stack Used

### Frontend
- HTML5
- CSS3
- JavaScript
- React.js
- Bootstrap 5

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Media Storage
- Image URL / cloud image link support
- Cloudinary or AWS S3 can be added later

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## Completed Requirements
- User registration and login
- User profile data
- Clothing listing system
- Upload clothing image URL
- Add item details: type, size, brand, condition, category, location
- Browse clothing items
- Item detail page
- Send swap requests
- Accept/reject/complete swap requests
- Swap status tracking
- Negotiation chat
- Swap value calculator
- Location/category/search filter
- Admin panel
- Manage users/listings/swaps
- Platform analytics
- Responsive design
- PRD document

## Setup

### Backend
```bash
cd backend
npm install
copy .env.example .env
npm run seed
npm run dev
```

### Frontend
```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

## Demo Accounts

Admin:
- admin@swapwear.com
- Admin123

User:
- maya@example.com
- User123

User:
- arjun@example.com
- User123

## Deployment

Backend on Render:
- Root directory: backend
- Build command: npm install
- Start command: npm start
- Env: MONGO_URI, JWT_SECRET, CLIENT_URL

Frontend on Vercel:
- Root directory: frontend
- Build command: npm run build
- Output directory: dist
- Env: VITE_API_URL

Developed by **Mohammed Abdul Subur**
