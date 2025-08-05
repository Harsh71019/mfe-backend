require('dotenv').config();
const mongoose = require('mongoose');
const MFE = require('./models/MFE');

const sampleMFEs = [
  {
    name: "productsMFE",
    url: "http://localhost:3001/remoteEntry.js",
    exposes: new Map([
      ["ProductList", "./src/components/ProductList"],
      ["ProductDetail", "./src/components/ProductDetail"]
    ]),
    routes: [
      { path: "/products", component: "ProductList" },
      { path: "/products/:id", component: "ProductDetail" }
    ],
    version: "1.2.0",
    isActive: true,
    metadata: {
      description: "Products management microfrontend",
      owner: "products-team",
      tags: ["ecommerce", "products"]
    }
  },
  {
    name: "cartMFE",
    url: "http://localhost:3002/remoteEntry.js",
    exposes: new Map([
      ["CartWidget", "./src/components/CartWidget"]
    ]),
    routes: [
      { path: "/cart", component: "CartWidget" }
    ],
    version: "1.0.5",
    isActive: true,
    metadata: {
      description: "Shopping cart microfrontend",
      owner: "cart-team",
      tags: ["ecommerce", "cart"]
    }
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mfe-manager');
    console.log('Connected to MongoDB');

    await MFE.deleteMany({});
    console.log('Cleared existing MFEs');

    await MFE.insertMany(sampleMFEs);
    console.log('Sample MFEs inserted successfully');

    await mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();