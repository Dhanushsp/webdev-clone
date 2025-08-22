import express from "express";
import { addReview, getReviews } from "../controllers/productController.js";

const reviewRouter = express.Router();

// Route to add a review to a specific product
reviewRouter.post("/add", addReview);

// Route to get all reviews for a specific product
reviewRouter.get("/:productId", getReviews);

export default reviewRouter;
