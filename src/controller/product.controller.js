import productSchema from "../schema/product.schema.js";
import { successResponse } from "../utils/success-response.js";
import asyncHandler from "../utils/async-handler.js";
import { ApiError } from "../utils/custom-error.js";

class ProductController {
    createProduct = asyncHandler(async (req, res) => {
        const data = await productSchema.create(req.body);
        if (!data) {
            throw new ApiError(404, "Product not found")
        };
        await successResponse(res, data, "Created", 201)
    })

    getProducts = async (req, res) => {
        const data = await productSchema.find()
        if (!data) {
            throw new ApiError(404, "Product not found")            
        };
        await successResponse(res, data)
    }
    getProductById = async (req, res) => {
        const data = await productSchema.findById(req.params.id)
        if (!data) {
            throw new ApiError(404, "Product not found")           
        };
        await successResponse(res, data)
    }
    updateProduct = async (req, res) => {
        const data = await productSchema.findByIdAndUpdate(req.params.id, req.body, {new: true})
        if (!data) {
            throw new ApiError(404, "Product not found")           
        };
        await successResponse(res, data, "Updated")
    }
    deleteProduct = async (req, res) => {
        const data = await productSchema.findByIdAndUpdate(req.params.id)
        if (!data) {
            throw new ApiError(404, "Product not found")
        };
        await successResponse(res, data, "Deleted")
    }
}
export default new ProductController()