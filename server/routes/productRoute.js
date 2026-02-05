import { Router } from "express";
import ProductController from "../controllers/productController.js";
import validateProductInput from "../middlewares/productValidation.js";

const productRouter = Router();

productRouter.get("/", ProductController.getProducts);
productRouter.get("/:id", ProductController.getProduct);

// ใส่ Middleware (ยาม) ไว้ก่อนถึง Controller (บ๋อย)
productRouter.post("/", validateProductInput, ProductController.createProduct);
productRouter.put("/:id", validateProductInput, ProductController.updateProduct);

productRouter.delete("/:id", ProductController.deleteProduct);

export default productRouter;