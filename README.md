# ✨ DreamGlosses

DreamGlosses is a fully functional, full-stack e-commerce web application for a boutique lip gloss brand. It features a beautiful, responsive storefront with scroll animations, a dynamic shopping cart, and a secure SQLite backend to manage customer orders via a dedicated admin dashboard.

## 🌟 Features

### Storefront
* **Dynamic Shopping Cart:** Add items, adjust quantities with smart `- 1 +` buttons, and view real-time total calculations.
* **Buy Now Option:** Skip the cart and go straight to checkout for frictionless purchasing.
* **Scroll Animations:** Smooth, modern fade-in animations as the user scrolls down the page.
* **Responsive Design:** Optimized for both desktop and mobile viewing.

### Order Management (Backend)
* **Secure Checkout:** Captures customer name, delivery address, items, total cost, and payment method (COD/UPI).
* **Local SQLite Database:** Orders are saved permanently without the need for complex cloud configurations or API keys.
* **Admin Orders Dashboard:** A dedicated `/orders.html` page to view the entire order history.
* **Full CRUD Functionality:** Edit existing orders or delete them instantly without page refreshes (anti-cached).

## 🛠️ Tech Stack

**Frontend:**
* HTML5 & CSS3 (Custom styling, no external UI libraries)
* Vanilla JavaScript (ES6+)
* Vite (Development server and build tool)

**Backend:**
* Node.js
* Express.js (REST API creation)
* SQLite3 (Lightweight, local database)
* CORS (Cross-Origin Resource Sharing)

## 📁 Project Structure

```text
dreamgloss/
├── dreamlogo.jpeg             # Brand logo
├── Joy gloss.jpeg             # Product image
├── Scarlet gloss.jpeg         # Product image
├── Tint gloss.jpeg            # Product image
├── Transparent gloss.jpeg     # Product image
├── index.html                 # Main Storefront
├── orders.html                # Orders Dashboard
├── package.json               # Node dependencies
├── server.js                  # Express backend & SQLite setup
├── vite.config.js             # Vite proxy configuration
└── src/
    ├── main.js                # Storefront logic & cart state
    ├── orders.js              # Dashboard logic (Fetch/Edit/Delete)
    └── style.css              # Global styles and animations
