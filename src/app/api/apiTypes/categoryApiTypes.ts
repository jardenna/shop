import type { SortParams, Status } from './adminApiTypes';
import type { DefaultResponse } from './sharedApiTypes';

export interface Category extends DefaultResponse {
  categoryName: string;
  categoryStatus: Status;
  id: string;
  scheduledDate?: Date;
}

export interface CategoriesResponse extends DefaultResponse {
  categories: Category[];
}

export interface CategoryItemResponse extends DefaultResponse {
  category: Category;
}

export interface CategoryParams extends SortParams {
  categoryName: string;
  categoryStatus: Status;
  createdAt: string;
}

export interface UpdateCategoryRequest {
  category: CreateCategoryRequest;
  id: string;
}

export interface MainCategory extends DefaultResponse {
  _id: string;
  categoryName: string;
  categoryStatus: Status;
  id: string;
  scheduledDate?: Date;
}

export interface CreateCategoryRequest {
  categoryName: string;
  categoryStatus: Status;
  scheduledDate?: Date;
}
