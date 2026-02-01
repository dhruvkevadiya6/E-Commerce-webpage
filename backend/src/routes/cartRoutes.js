import express from "express";
import { addToCart, getCart, updateCartItemQty,removeCartItem} from "../controllers/cartController.js";

const router = express.Router();

router.post("/add", addToCart);
router.get("/:userId", getCart);
router.patch("/:cartId/:productId", updateCartItemQty);
router.delete("/:cartId/:productId", removeCartItem);

export default router;
