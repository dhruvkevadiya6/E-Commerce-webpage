import sequelize from "../config/database.js";

import User from "./User.js";
import Product from "./Product.js";
import Cart from "./Cart.js";
import CartItem from "./CartItem.js";

// Associations
User.hasOne(Cart);
Cart.belongsTo(User);

Cart.belongsToMany(Product, { through: CartItem });
Product.belongsToMany(Cart, { through: CartItem });

export {
  sequelize,
  User,
  Product,
  Cart,
  CartItem,
};

