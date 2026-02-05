import ProductService from "../services/productService.js";

const ProductController = {
  async getProducts(req, res) {
    try {
      const keywords = req.query.keywords;
      const category = req.query.category;
      
      // บ๋อย: "พ่อครัวครับ! ลูกค้าอยากได้ของที่มีคำว่า... (ส่ง keywords ไป)"
      const products = await ProductService.getAllProducts(keywords, category);
      
      return res.json({ data: products });
    } catch (error) {
      return res.status(500).json({ message: `${error}` });
    }
  },

  async getProduct(req, res) {
    try {
      const id = req.params.id;
      const product = await ProductService.getProductById(id);
      return res.json({ data: product });
    } catch (error) {
      return res.status(500).json({ message: `${error}` });
    }
  },

  async createProduct(req, res) {
    try {
      const result = await ProductService.createProduct(req.body);
      return res.json({
        message: `Product Id ${result.insertedId} has been created successfully`,
      });
    } catch (error) {
      return res.status(500).json({ message: `${error}` });
    }
  },

  async updateProduct(req, res) {
    try {
      const id = req.params.id;
      await ProductService.updateProduct(id, req.body);
      return res.json({
        message: `Product record ${id} has been updated successfully`,
      });
    } catch (error) {
      return res.status(500).json({ message: `${error}` });
    }
  },

  async deleteProduct(req, res) {
    try {
      const id = req.params.id;
      await ProductService.deleteProduct(id);
      return res.json({
        message: `Product record ${id} has been deleted successfully`,
      });
    } catch (error) {
      return res.status(500).json({ message: `${error}` });
    }
  },
};

export default ProductController;