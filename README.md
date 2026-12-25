# Gourmet Bites — Restaurant Website Template

A modern, responsive, high-converting restaurant template built with clean HTML, CSS, and vanilla JavaScript. Designed for easy customization for local restaurant clients.

---

## Quick Customization Guide

All client-specific information is centralized in **`config.js`**. You do not need to edit HTML files to set up a new restaurant client.

### Step 1: Open `config.js`
Modify the `config` object with your client's details:

```javascript
const config = {
  restaurantName: "Trattoria Bella",
  whatsappNumber: "15551234567",     // Country code + number without symbols or spaces
  phoneNumber: "+1 (555) 123-4567",
  address: "456 Pasta Lane, Italian Quarter, Chicago, IL 60601",
  openingHours: [
    "Tuesday - Sunday: 12:00 PM - 10:00 PM",
    "Monday: Closed"
  ],
  menuItems: [
    {
      name: "Truffle Carbonara",
      description: "Handmade spaghetti with fresh egg yolk, pecorino romano, pancetta, and black truffle shavings.",
      price: "$24.00",
      image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&q=80&w=800"
    },
    // Add more menu items here...
  ],
  mapAddress: "456 Pasta Lane, Chicago, IL 60601"
};
```

### Step 2: Replace Images (Optional)
- **Hero Background**: Located in `style.css` under `.hero` (background property).
- **About Section & Menu Cards**: Sourced via Unsplash URLs in `index.html` or `config.js`. Replace with client food photos for best conversion results.

### Step 3: Review Demo Labels
- **Reviews & Prices**: Clearly labeled as demo content in the template so clients know they can supply their own testimonials and pricing.

---

## Features
- **Config-Driven**: Name, phone, WhatsApp, hours, address, and menu items load automatically from `config.js`.
- **Dynamic Google Maps Embed**: Automatically embeds a responsive Google map based on the configured address.
- **WhatsApp Integration**: Automatically populates reservation / booking buttons with the client's WhatsApp number.
- **Mobile Responsive**: Fully optimized mobile navigation menu and fluid grid layouts.
- **Zero Build Tools Required**: Pure static HTML, CSS, and JS — deployable on any hosting provider (Netlify, Vercel, GitHub Pages, cPanel).
