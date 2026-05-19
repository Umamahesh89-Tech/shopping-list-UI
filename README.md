# ShopEasy - E-Commerce Platform

A modern, responsive e-commerce application built with React and Tailwind CSS.

## Features

✨ **Product Browsing**
- Grid-based product display
- Search functionality (by name, category, description)
- Category filtering
- Product favorites system

🛒 **Shopping Cart**
- Add products to cart
- Adjust quantity with increment/decrement controls
- Remove items from cart
- Clear entire cart
- Subtotal calculation

📱 **Responsive Design**
- Mobile-first approach
- Seamless experience across all devices
- Tailwind CSS for modern styling

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── NavBar/         # Header navigation
│   ├── CategoryFilter/ # Category selection buttons
│   ├── ProductCard/    # Individual product card
│   ├── ProductGrid/    # Product grid layout
│   ├── Cart/           # Shopping cart modal
│   └── EmptyState/     # Empty state UI
├── data/               # Static data
│   ├── products.js     # Product catalog
│   └── categories.js   # Category list
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Umamahesh89-Tech/E-commerce-platform.git
cd E-commerce-platform
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **JavaScript (ES6+)** - Modern JavaScript

## Components Overview

### NavBar
- Search bar for product search
- Cart button with item counter
- Branding and description

### CategoryFilter
- Clickable category buttons
- Active state styling
- Category switching

### ProductCard
- Product image, name, and description
- Price display
- Add to cart button
- Favorite/wishlist toggle

### ProductGrid
- Responsive grid layout (1-3 columns)
- Maps products to ProductCard components
- Empty state when no products match

### Cart
- Sidebar modal display
- Item list with images
- Quantity controls (±)
- Remove item functionality
- Subtotal calculation
- Clear cart and checkout buttons

### CartItem
- Individual cart item display
- Quantity adjustment
- Item removal
- Subtotal per item

## Features Details

### Search Functionality
- Real-time search across product names, descriptions, and categories
- Case-insensitive matching
- Combines with category filter

### Favorites System
- Toggle products as favorites
- Heart icon indicates favorite status
- State persists during session

### Cart Management
- Add products with quantity tracking
- Increment/decrement quantity
- Remove individual items
- Clear entire cart
- Automatic subtotal calculation

## Future Enhancements

- [ ] User authentication
- [ ] Payment integration
- [ ] Order history
- [ ] Product reviews and ratings
- [ ] Inventory management
- [ ] Admin dashboard
- [ ] Local storage for cart persistence
- [ ] Checkout process

## License

This project is open source and available under the MIT License.

## Contact

For questions or suggestions, please reach out via GitHub issues.

---

Made with ❤️ by Umamahesh89-Tech
