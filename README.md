# Recast Designs – Technical Assessment

## Overview

This project is a responsive e-commerce product section built using:

- HTML5
- CSS3
- Vanilla JavaScript

The layout follows the provided Figma design for both Desktop and Mobile.

---

## Features

- Responsive layout (Desktop & Mobile)
- Dynamic rendering of products from a local data object
- Class-based JavaScript structure
- Add to Cart functionality
- Cart count and total update dynamically

---

## Project Structure

project/
│
├── index.html
├── css/
│ └── main.css
├── js/
│ └── main.js
└── images/

---

## JavaScript Architecture

The project is structured into:

- `ShopController` → Main controller that connects logic and UI
- `CartManager` → Manages cart state and calculations
- `UIManager` → Handles DOM rendering and UI updates
- `DATA_STORE` → Local object that contains product data

Products are not hardcoded in HTML. All product cards and product details are generated dynamically using JavaScript.

---

## How To Run

1. Clone or download the repository.
2. Open `index.html` in your browser.
3. No build tools or frameworks are required.

---

## Notes

- No external frameworks were used.
- Cart state is handled in memory.
- All UI updates happen dynamically after user interaction.
