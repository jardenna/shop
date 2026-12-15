import mongoose from 'mongoose';
import asyncHandler from '../middleware/asyncHandler.js';
import Product from '../models/productModel.js';
import User from '../models/userModel.js';
import { formatMongoData } from '../utils/formatMongoData.js';
import { toggleItemInArray } from '../utils/toggleItemInArray.js';

// @desc    Get favorite
// @route   /api/favorites
// @method  GET
// @access  Private
const getFavorites = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  if (!req.user) {
    return res.status(401).json({
      message: 'Unauthorized',
    });
  }

  const userWithFavorites = await User.findById(userId)
    .populate({
      path: 'favorites',
      select:
        'productName price discount sizes colors images brand countInStock subCategory',
      populate: {
        path: 'subCategory',
        select: 'category',
        populate: {
          path: 'subCategoryName category',
          select: 'categoryName',
        },
      },
    })
    .lean();

  const formattedFavorites = formatMongoData(
    userWithFavorites.favorites.map((favorite) => {
      const { images, subCategory, ...restData } = favorite;

      return {
        ...restData,
        image: images[0],
        categoryName: subCategory.category.categoryName,
        subCategoryName: subCategory.subCategoryName,
      };
    }),
  );

  res.status(200).json(formattedFavorites);
});

// @desc    Toggle favorite
// @route   /api/favorites/:id
// @method  POST
// @access  Public
const toggleFavorite = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const productId = req.params.id;

  if (!mongoose.Types.ObjectId.isValid(productId)) {
    return res
      .status(400)
      .json({ success: false, message: 'Invalid product ID' });
  }

  const product = await Product.findById(productId);

  if (!product) {
    return res
      .status(404)
      .json({ success: false, message: 'Product not found' });
  }

  const user = await User.findById(userId);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  const alreadyInFavorites = user.favorites.includes(productId);
  user.favorites = toggleItemInArray(user.favorites, productId);
  await user.save();

  res.status(200).json({
    isFavorite: !alreadyInFavorites,
  });
});

export { getFavorites, toggleFavorite };
