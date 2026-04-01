const db = require("../../models");

const Product = db.Product;

class ProductController {
  async index(req, res) {
    try {
      const products = await Product.findAll();
      return res.json(products);
    } catch (error) {
      return res.status(500).json(error);
    }
  }

  async show(req, res) {
    const { id } = req.params;

    try {
      const product = await Product.findByPk(id);

      if (!product) {
        return res.status(404).json({ error: "Produto não encontrado" });
      }

      return res.json(product);
    } catch (error) {
      return res.status(500).json(error);
    }
  }

  async store(req, res) {
    try {
      const product = await Product.create(req.body);
      return res.status(201).json(product);
    } catch (error) {
      return res.status(500).json(error);
    }
  }

  async update(req, res) {
    const { id } = req.params;

    try {
      const product = await Product.findByPk(id);

      if (!product) {
        return res.status(404).json({ error: "Produto não encontrado" });
      }

      await product.update(req.body);

      return res.json(product);
    } catch (error) {
      return res.status(500).json(error);
    }
  }

  async delete(req, res) {
    const { id } = req.params;

    try {
      const product = await Product.findByPk(id);

      if (!product) {
        return res.status(404).json({ error: "Produto não encontrado" });
      }

      await product.destroy();

      return res.json({ message: "Produto deletado" });
    } catch (error) {
      return res.status(500).json(error);
    }
  }
}

module.exports = new ProductController();
