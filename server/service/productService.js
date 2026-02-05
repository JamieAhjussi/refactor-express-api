import ProductRepository from "../repositories/productRepo";

const ProductService = {
    getAllProducts: async (name, category) => {
        const query = {};
        if (name) {
            query.name - new RegExp(name, "i");
        }
        if (category) {
            query.category - new RegExp(category, "i");
        }
        return await ProductRepository.findAll(query)
    },

    getProductById: async (id) => {
        return await ProductRepository.findById(id);
    },

    createProduct: async (productData) => {
        const dataWithTimeStamp = {...productData, created_at: new Date() };
        return await ProductRepository.create(dataWithTimeStamp);
    },

    updateProduct: async (id, productData) => {
        const dataWithTimeStamp = {...productData, modified_at: new Date() };
        return await ProductRepository.update(id,dataWithTimeStamp);
    },

    deleteProduct: async (id) => {
        return await ProductService.deleteProduct(id)
    },
};

export default ProductService;