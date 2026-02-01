import { Product } from "../models/index.js";

export const createProduct = async (req, res) => {
  try {
    const { title, description, price } = req.body;
    const image = req.file ? req.file.buffer : null; 

    const product = await Product.create({ title, description, price, image });

    res.status(201).json({
      id: product.id,
      title: product.title,
      description: product.description,
      price: product.price
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll();

    const prods = products.map(p => ({
      id: p.id,
      title: p.title,
      description: p.description,
      price: p.price,
      imageBase64: p.image ? `data:image/jpeg;base64,${p.image.toString('base64')}` : null
    }));

    res.json({
      total: prods.length,
      products: prods
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
