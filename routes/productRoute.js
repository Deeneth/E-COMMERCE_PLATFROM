const express = require("express");
const { getProduct, postProduct, deleteProduct, updateProduct } = require("../controller/productController");
const { auth, adminAuth } = require("../middleware/auth");

const router = express.Router();

router.get("/getproduct", getProduct);
router.post("/postProduct", adminAuth, postProduct);
router.delete("/deleteProduct/:id", adminAuth, deleteProduct);
router.put("/updateProduct/:id", adminAuth, updateProduct);

module.exports = router;
