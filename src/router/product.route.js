import controller from '../controller/product.controller.js';
import { Router } from 'express';

const router = Router();

router
    .post("/", controller.createProduct)
    .get("/", controller.getProducts)
    .get("/:id", controller.getProductById)
    .put("/:id", controller.updateProduct)
    .delete("/:id", controller.deleteProduct)


export default router;