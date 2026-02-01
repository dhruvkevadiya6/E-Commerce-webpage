import { Cart, Product, CartItem } from "../models/index.js";

// Add to cart (only increases quantity)
export const addToCart = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    let cart = await Cart.findOne({ where: { UserId: userId } });

    if (!cart) {
      cart = await Cart.create({ UserId: userId });
    }

    const [item, created] = await CartItem.findOrCreate({
      where: { CartId: cart.id, ProductId: productId },
      defaults: { quantity: 1 },
    });

    if (!created) {
      item.quantity += 1;
      await item.save();
    }

    const updatedCart = await Cart.findByPk(cart.id, {
      include: {
        model: Product,
        through: { attributes: ["quantity"] },
      },
    });

    res.json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Get cart
export const getCart = async (req, res) => {
  try {
    const { userId } = req.params;

    const cart = await Cart.findOne({
      where: { UserId: userId },
      include: {
        model: Product,
        through: { attributes: ["quantity"] },
      },
    });

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Increase / Decrease quantity
export const updateCartItemQty = async (req, res) => {
  try {
    const { cartId, productId } = req.params;
    const { action } = req.body; 

    const item = await CartItem.findOne({
      where: { CartId: cartId, ProductId: productId },
    });

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    if (action === "inc") {
      item.quantity += 1;
      await item.save();
    }

    if (action === "dec" && item.quantity > 1) {
      item.quantity -= 1;
      await item.save();
    }


    const updatedCart = await Cart.findByPk(cartId, {
      include: {
        model: Product,
        through: { attributes: ["quantity"] },
      },
    });

    res.json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



//remove cart controller
export const removeCartItem = async (req, res) => {
  try {
    const { cartId, productId } = req.params;

    const item = await CartItem.findOne({
      where: { CartId: cartId, ProductId: productId },
    });

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    await item.destroy();

    const updatedCart = await Cart.findByPk(cartId, {
      include: {
        model: Product,
        through: { attributes: ["quantity"] },
      },
    });

    res.json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
