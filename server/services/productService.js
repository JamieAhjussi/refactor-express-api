import ProductRepository from "../repositories/productRepository.js";

const ProductService = {
  async getAllProducts(keywords, category) {
    // พ่อครัว: "ลูกค้าสั่งค้นหาชื่อนี้ เดี๋ยวปรุงเงื่อนไข (Query) ให้ก่อนส่งให้เด็กคลัง"
    const query = {};
    if (keywords) {
      query.name = new RegExp(keywords, "i");
    }
    if (category) {
      query.category = new RegExp(category, "i");
    }
    
    return await ProductRepository.findMany(query);
  },

  async getProductById(id) {
    return await ProductRepository.findOneById(id);
  },

  async createProduct(productData) {
    // พ่อครัว: "ก่อนเก็บของ แปะฉลากวันที่ผลิต (created_at) ให้ก่อน"
    const newProduct = {
      ...productData,
      created_at: new Date(),
    };
    return await ProductRepository.create(newProduct);
  },

  async updateProduct(id, productData) {
    // พ่อครัว: "ก่อนแก้ของ แปะฉลากวันที่แก้ไข (modified_at) ให้ด้วย"
    const updateData = {
      ...productData,
      modified_at: new Date(),
    };
    return await ProductRepository.update(id, updateData);
  },

  async deleteProduct(id) {
    return await ProductRepository.delete(id);
  },
};

export default ProductService;