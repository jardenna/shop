import express from 'express';
import {
  checkScheduled,
  createSubCategory,
  deleteSubCategory,
  getAllSubCategories,
  getMenuByParentCategory,
  getSubCategoriesWithParent,
  getSubCategoryById,
  publishCategory,
  updateSubCategory,
} from '../controllers/subCategoryController.js';
import {
  authenticate,
  authorizeAdmin,
  authorizeEmployee,
} from '../middleware/authMiddleware.js';
import { filterCategoriesMiddleware } from '../middleware/filterCategoriesMiddleware.js';
import languageMiddleware from '../middleware/languageMiddleware.js';

const router = express.Router();

router.get(
  '/with-parent',
  authenticate,
  authorizeEmployee,
  getSubCategoriesWithParent,
);

router.get('/scheduled', checkScheduled);
router.get('/menu', languageMiddleware, getMenuByParentCategory);
router
  .route('/')
  .post(languageMiddleware, authenticate, authorizeEmployee, createSubCategory)
  .get(languageMiddleware, filterCategoriesMiddleware, getAllSubCategories);

router.patch('/:id/publish', authenticate, languageMiddleware, publishCategory);

router
  .route('/:id')
  .post(languageMiddleware, authenticate, authorizeEmployee, createSubCategory)
  .put(languageMiddleware, authenticate, authorizeEmployee, updateSubCategory)
  .get(languageMiddleware, authenticate, authorizeEmployee, getSubCategoryById)
  .delete(languageMiddleware, authenticate, authorizeAdmin, deleteSubCategory);

export default router;
