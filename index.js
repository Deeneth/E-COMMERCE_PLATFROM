const express = require("express");
const ProductRoute = require("./routes/productRoute");
const AuthRoute = require("./routes/authRoute");
const OrderRoute = require("./routes/orderRoute");
const TestRoute = require("./routes/testRoute");
const dotenv = require("dotenv");
const connectdb = require("./config/db");
const cors = require("cors");

dotenv.config();
connectdb();
const app = express();

app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? process.env.FRONTEND_URL 
    : 'http://13.61.190.62:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test route
app.get("/", (req, res) => {
  res.json({ 
    message: "MERN E-commerce API is running!", 
    status: "success",
    endpoints: {
      auth: "/api/auth/login, /api/auth/register",
      products: "/api/getproduct",
      health: "/api/test/health"
    }
  });
});

app.use("/api/test", TestRoute);
app.use("/api/auth", AuthRoute);
app.use("/api/orders", OrderRoute);
app.use("/api", ProductRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
