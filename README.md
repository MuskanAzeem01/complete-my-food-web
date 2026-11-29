# Spicy Bite - Food Delivery Frontend

## Stack
- React + Vite
- React Router
- Tailwind CSS (base utilities) + custom CSS
- Lucide React icons
- LocalStorage demo cart/order state

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. In the terminal run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite (normally http://localhost:5173).

## Routes
- `/` Home
- `/menu` Menu/search/category filtering
- `/login` Login/signup demo UI
- `/cart` Cart
- `/checkout` Demo checkout
- `/track` Demo order tracking
- `/contact` Contact form demo
- `/privacy` Sample privacy policy

## Notes
- The demo login/signup is not real authentication.
- Checkout is demo-only, and order tracking saves the last demo order in localStorage.
- Food images are remote Unsplash URLs. Replace with owned/approved assets before production.
- Replace sample contact details and policy copy before launch.
- Later, wire React UI to your Express APIs and MongoDB.
