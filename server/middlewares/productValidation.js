const validateProduct = {
    ProductValidation: (req, res, next) => {
        const { name, price, category, image, description } = req.body;

        if (!name || typeof name !== "string" || name.trim().length === 0) {
            return res.status(400).json({
                message: "Product name is required"
            });
        }

        if (!price || typeof price !== "number" || price <= 0) {
            return res.status(400).json({
                message: "Product price is required and must be a positive number"
            });
        }

        if (!category || typeof category !== "string" || category.trim().length === 0) {
            return res.status(400).json({
                message: "Product category is required"
            });
        }

        if (!description || typeof description !== "string" || description.trim().length < 10) {
            return res.status(400).json({
                message: "Product description is required and must have at least 10 characters"
            });
        }

        if (!image || typeof image !== "string" || image.trim().length === 0) {
            return res.status(400).json({
                message: "Product image is required"
            });
        }

        next();
    },
};

export default validateProduct;