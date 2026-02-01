import { User, Cart } from "../models/index.js";

export const createUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    const exist = await User.findOne({ where: { email } });
    if (exist) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({ name, email });

    await Cart.create({ UserId: user.id });

    res.status(201).json({ message: "User created", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      include: { model: Cart } 
    });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
