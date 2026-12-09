import mongoose from 'mongoose';
import { PUBLISHED, SCHEDULED } from '../config/constants.js';
import asyncHandler from '../middleware/asyncHandler.js';
import scheduledStatusHandler from '../middleware/scheduledStatusHandler.js';
import Category from '../models/categoryModel.js';
import Product from '../models/productModel.js';
import SubCategory from '../models/subCategoryModel.js';
import { formatMongoData } from '../utils/formatMongoData.js';
import { getAllowedSizes } from '../utils/sizeUtils.js';
import { sortColumns } from '../utils/sortColumns.js';
import { t } from '../utils/translator.js';
import { updateScheduledItems } from '../utils/UpdateScheduledItemsOptions.js';
import { validateSubCategory } from '../validators/validateSubCategory.js';

// @desc    Create SubCategory
// @route   /api/subcategories
// @method  POST
// @access  Private for admin and employees
const createSubCategory = [
  scheduledStatusHandler('categoryStatus'),
  asyncHandler(async (req, res) => {
    const {
      subCategoryName,
      category,
      categoryStatus,
      scheduledDate,
      translationKey,
    } = req.body;

    const validationResult = await validateSubCategory({
      categoryStatus,
      scheduledDate,
      categoryId: category,
      translationKey,
      subCategoryName,
      lang: req.lang,
    });

    if (!validationResult.success) {
      return res.status(400).json(validationResult);
    }

    const allowedSizes = getAllowedSizes(translationKey);

    const subCategoryData = {
      subCategoryName,
      category,
      categoryStatus,
      translationKey,
      allowedSizes,
    };

    if (categoryStatus === SCHEDULED) {
      subCategoryData.scheduledDate = scheduledDate;
    } else {
      subCategoryData.scheduledDate = null; // clear if not scheduled
    }

    const subCategory = new SubCategory(subCategoryData);
    await subCategory.save();

    const mainCategoryData =
      await Category.findById(category).select('categoryName');

    const createdSubCategory = {
      id: subCategory._id,
      mainCategory: {
        id: mainCategoryData._id,
        categoryName: mainCategoryData.categoryName,
      },
      categoryName: subCategory.subCategoryName,
      categoryStatus: subCategory.categoryStatus || 'Inactive',
      scheduledDate: subCategory.scheduledDate,
      createdAt: subCategory.createdAt,
      updatedAt: subCategory.updatedAt,
      productCount: 0,
    };

    res.status(201).json({
      success: true,
      message: t('categoryCreated', req.lang),
      ...createdSubCategory,
    });
  }),
];

// @desc    Get All SubCategories
// @route   /api/subcategories
// @method  GET
// @access  Public
const getAllSubCategories = asyncHandler(async (req, res) => {
  const sortField = req.query.sortField;
  const sortOrder = req.query.sortOrder === 'desc' ? -1 : 1;

  const scheduledItems = await SubCategory.find({
    categoryStatus: 'Scheduled',
  }).lean();

  await updateScheduledItems({
    items: scheduledItems,
    model: SubCategory,
    statusKey: 'categoryStatus',
  });

  const baseMatch = {};
  const postLookupMatch = {};

  // Apply filters BEFORE lookup
  if (req.filter?.categoryStatus) {
    baseMatch.categoryStatus = req.filter.categoryStatus;
  }

  if (req.filter?.subCategoryName) {
    const values = Array.isArray(req.filter.subCategoryName)
      ? req.filter.subCategoryName
      : req.filter.subCategoryName.split(',');

    baseMatch.$or = values.map((value) => ({
      subCategoryName: {
        $regex: value.trim(),
        $options: 'i',
      },
    }));
  }

  if (req.filter?.createdAt) {
    baseMatch.createdAt = req.filter.createdAt;
  }

  if (req.filter?.categoryName) {
    postLookupMatch.categoryName = req.filter.categoryName;
  }

  const subCategories = await SubCategory.aggregate([
    {
      $match: baseMatch,
    },
    {
      $lookup: {
        from: 'categories',
        localField: 'category',
        foreignField: '_id',
        as: 'mainCategory',
      },
    },
    {
      $unwind: {
        path: '$mainCategory',
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $addFields: {
        'mainCategory.id': '$mainCategory._id',
        categoryName: '$mainCategory.categoryName',
      },
    },
    {
      $lookup: {
        from: 'products',
        localField: '_id',
        foreignField: 'subCategory',
        as: 'products',
      },
    },
    {
      $addFields: {
        productCount: { $size: '$products' },
      },
    },
    {
      $match: postLookupMatch,
    },
    {
      $project: {
        products: 0,
        'mainCategory._id': 0,
        category: 0,
      },
    },
  ]);

  const sortedColums = sortColumns({
    collection: subCategories,
    sortField,
    sortOrder,
    language: req.lang,
  });

  const formattedCategories = formatMongoData(sortedColums);

  res.status(200).json({
    success: true,
    subCategories: formattedCategories,
  });
});

// @desc    Check if category is scheduled
// @route   /api/scheduled
// @method  GET
// @access  Public
const checkScheduled = asyncHandler(async (req, res) => {
  const now = new Date();

  const hasScheduled = await SubCategory.exists({
    categoryStatus: SCHEDULED,
    scheduledDate: { $lte: now },
  });

  res.status(200).json({ hasScheduled: !!hasScheduled });
});

// @desc    Get category by id
// @route   /api/category/id
// @method  GET
// @access  Public
const getSubCategoryById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const subCategory = await SubCategory.findById(id)
    .populate({
      path: 'category',
      select: 'categoryName categoryStatus',
    })
    .lean();

  if (!subCategory) {
    return res.status(404).json({
      success: false,
      message: t('resourceNotFound', req.lang),
    });
  }

  // Check if subcategory have attached products. If so it is not allowed to delete the subcategory
  const productCount = await Product.countDocuments({
    subCategory: id,
  });

  const { category: mainCategory, ...rest } = subCategory;

  res.status(200).json(
    formatMongoData({
      ...rest,
      mainCategory: {
        ...mainCategory,
        id: mainCategory._id.toString(),
      },
      productCount,
    }),
  );
});

// @desc    Get subcategories with parent category
// @route   /api/subcategories/with-parent
// @method  GET
// @access  Private for employees
const getSubCategoriesWithParent = asyncHandler(async (req, res) => {
  const subCategories = await SubCategory.aggregate([
    {
      $lookup: {
        from: 'categories',
        localField: 'category',
        foreignField: '_id',
        as: 'parentCategory',
      },
    },
    {
      $unwind: {
        path: '$parentCategory',
        preserveNullAndEmptyArrays: true, // Allow subcategories without a parent category
      },
    },
    {
      $project: {
        categoryStatus: '$categoryStatus',
        label: '$subCategoryName',
        translationKey: '$translationKey',
        allowedSizes: '$allowedSizes',
        categoryId: '$_id',
        parentCategoryName: '$parentCategory.categoryName',
        _id: 0,
      },
    },
  ]);

  res.status(200).json(subCategories);
});

// @desc    Get sub cat items if main cat is published
// @route   /api/subcategories//menu/?parentCategoryName=Kids
// @method  GET
// @access  Public
const getMenuByParentCategory = asyncHandler(async (req, res) => {
  const { parentCategoryName } = req.query;

  const subCategories = await SubCategory.find({
    categoryStatus: PUBLISHED,
  })
    .populate({
      path: 'category',
      select: 'categoryName',
    })
    .lean();

  // Filter by parent category name
  const priorityOrder = ['clothing', 'shoes', 'accessoriesAndToys'];

  const menu = subCategories
    .filter(
      (sub) =>
        sub.category?.categoryName?.toLowerCase() ===
        parentCategoryName?.toLowerCase(),
    )
    .map((sub) => ({
      label: t(sub.translationKey, req.lang) || t(sub.translationKey, 'en'),
      translationKey: sub.translationKey,
      categoryId: sub._id,
    }))
    .sort((a, b) => {
      const aIndex = priorityOrder.indexOf(a.translationKey);
      const bIndex = priorityOrder.indexOf(b.translationKey);

      const aInPriority = aIndex !== -1;
      const bInPriority = bIndex !== -1;

      if (aInPriority && bInPriority) {
        return aIndex - bIndex;
      }
      if (aInPriority) {
        return -1;
      }
      if (bInPriority) {
        return 1;
      }

      // fallback: sort by translated label
      return a.label.localeCompare(b.label);
    })
    .map(({ label, categoryId }) => ({ label, categoryId }));

  res.status(200).json(menu);
});

// @desc    Update SubCategory
// @route   /api/subcategories/:id
// @method  PUT
// @access  Private for admin and employees
const updateSubCategory = [
  scheduledStatusHandler('categoryStatus'),
  asyncHandler(async (req, res) => {
    let {
      subCategoryName,
      category,
      categoryStatus,
      scheduledDate,
      translationKey,
    } = req.body;

    // Normalize category if a name like "Men" is sent
    if (category && !mongoose.Types.ObjectId.isValid(category)) {
      const categoryDoc = await Category.findOne({ categoryName: category });

      if (!categoryDoc) {
        return res.status(400).json({
          success: false,
          message: 'Invalid category',
        });
      }

      category = categoryDoc._id;
    }

    const validationResult = await validateSubCategory({
      categoryStatus,
      scheduledDate,
      categoryId: category,
      translationKey,
      subCategoryName,
      lang: req.lang,
    });

    if (!validationResult.success) {
      return res.status(400).json(validationResult);
    }

    const subCategory = await SubCategory.findById(req.params.id);

    if (!subCategory) {
      return res.status(404).json({
        success: false,
        message: 'Subcategory not found',
      });
    }

    if (subCategoryName) {
      subCategory.subCategoryName = subCategoryName;
    }
    if (category) {
      subCategory.category = category;
    }
    if (categoryStatus) {
      subCategory.categoryStatus = categoryStatus;
    }
    if (translationKey) {
      subCategory.translationKey = translationKey;
    }

    if (categoryStatus === SCHEDULED) {
      subCategory.scheduledDate = scheduledDate;
    } else {
      subCategory.scheduledDate = null;
    }

    await subCategory.save();

    res.status(200).json({
      success: true,
      message: t('categoryUpdated', req.lang),
      updatedSubCategory: subCategory,
    });
  }),
];

// @desc    Delete SubCategory
// @route   /api/subcategories/:id
// @method  DELETE
// @access  Private for admin
const deleteSubCategory = asyncHandler(async (req, res) => {
  const subCategoryId = req.params.id;

  // Check if  products are associated with this subcategory
  const products = await Product.find({ subCategory: subCategoryId });
  if (products.length > 0) {
    return res.status(400).json({
      success: false,
      message: t('deleteOrReassignCategory', req.lang),
    });
  }

  // Proceed with deletion if no products are associated
  const subCategory = await SubCategory.findByIdAndDelete(subCategoryId);
  if (!subCategory) {
    return res.status(404).json({
      success: false,
      message: t('resourceNotFound', req.lang),
    });
  }

  res.status(200).json({
    success: true,
    message: t('categoryDeleted', req.lang),
  });
});

// @desc    Publish category
// @route   /api/category/:id/publish
// @method  PATCH
// @access  Private for admin and employees
const publishCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const subCategory = await SubCategory.findById(id);

  if (!subCategory) {
    return res.status(404).json({
      success: false,
      message: t('resourceNotFound', req.lang),
    });
  }

  await SubCategory.findByIdAndUpdate(
    id,
    {
      $set: { categoryStatus: PUBLISHED },
      $unset: { scheduledDate: '' },
    },
    { runValidators: true },
  );

  const updatedCategory = await SubCategory.findById(id)
    .populate({
      path: 'category',
      select: 'categoryName categoryStatus',
    })
    .lean();

  res.status(200).json({
    success: true,
    message: t('categoryPublished', req.lang),
    category: updatedCategory,
  });
});

export {
  checkScheduled,
  createSubCategory,
  deleteSubCategory,
  getAllSubCategories,
  getMenuByParentCategory,
  getSubCategoriesWithParent,
  getSubCategoryById,
  publishCategory,
  updateSubCategory,
};
