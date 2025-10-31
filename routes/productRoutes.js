import express from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/productController.js';
import { protect } from '../middleware/authMiddleware.js';
import { uploadProduct } from '../middleware/uploadMiddleware.js'; // ✅ Correct import
const router = express.Router();
const upload = uploadProduct; // ✅ Use the correct upload middleware

// Routes
router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', protect, upload.single('image'), createProduct);
router.put('/:id', protect, upload.single('image'), updateProduct);
router.delete('/:id', protect, deleteProduct);

export default router;
