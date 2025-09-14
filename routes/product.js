import express from "express";
import { getProducts, addProduct, restock } from "../controllers/productController.js";

const router = express.Router();

router.get("/", getProducts);
router.post("/", addProduct);
router.post("/restock", restock);

export default router;
