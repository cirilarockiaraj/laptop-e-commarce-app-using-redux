# LaptopHub – Laptop E-Commerce Application

LaptopHub is a responsive laptop e-commerce application built using React and Redux. Users can explore laptops, view product details and ratings, add products to their shopping cart, and manage quantities with dynamic price calculations. Product data is dynamically fetched from MockAPI.

## Features

- Responsive navigation and homepage
- Dynamic product data fetching from MockAPI
- Laptop categories and product listings
- Dynamic star ratings
- Add and remove products from the shopping cart
- Centralized state management using Redux
- Quantity selection from 1 to 10 and custom quantities using the 10+ option
- Stock availability validation with a maximum quantity of 500 units per product
- Automatic product total and grand total calculation
- Automatic 3% discount calculation
- Checkout button validation for unavailable stock and empty carts
- Indian Rupee (INR) currency formatting
- Responsive design for desktop, tablet, and mobile devices

## Tech Stack

- React.js
- Redux
- JavaScript (ES6+)
- HTML5 and CSS3
- React Router DOM
- MockAPI
- REST API
- Font Awesome
- Vite

## Installation and Setup

1. Open the project folder in a terminal.

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL displayed in the terminal.

## Production Build

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Application Routes

| Route | Description |
| --- | --- |
| `/` | Homepage with laptop categories, products, and offers |
| `/cart` | Shopping cart and order summary |

## State Management

The application uses Redux for centralized state management,
replacing React Context API and custom reducer-based state handling.

Redux manages:

- Product data
- Shopping cart items
- Product quantity updates
- Adding and removing products
- Shared application state across components

## API Integration

Product data is dynamically retrieved from MockAPI using REST API
calls instead of relying on local JSON files.

This integration provides:

- Dynamic product listings
- Separation of frontend and data management
- Easier product data maintenance
- Centralized product state management using Redux

## Cart Functionality

The shopping cart uses Redux to manage cart items across components.
Product quantities can be updated dynamically, and the application
automatically recalculates the total price and discount.

- Product Total = Unit Price × Quantity
- Discount = Total Price × 3%
- Grand Total = Total Price − Discount

When a quantity exceeds 500 units, the product is marked as
unavailable and checkout is disabled.

## Future Enhancements

- Product search and advanced filtering
- User authentication and authorization
- Persistent shopping cart
- Dedicated backend API and database integration
- Real-time inventory management
- Payment gateway integration
- Order history and tracking

## Project Status

LaptopHub is a responsive e-commerce frontend application integrated
with MockAPI for dynamic product data retrieval and Redux for
centralized state management.

Checkout validation is implemented. Actual payment processing
and order placement are not yet implemented.

## Author

**Ciril Arockiaraj S**

- LinkedIn: [ciril-arockiaraj-s](https://www.linkedin.com/in/ciril-arockiaraj-s/)
- GitHub: [cirilarockiaraj](https://github.com/cirilarockiaraj)

---