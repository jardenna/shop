import { roleValues, statusValues } from '../apiConstants';
import type { DefaultResponse, SortOrder } from './sharedApiTypes';

export type Roles = (typeof roleValues)[number];
export type Status = (typeof statusValues)[number];
export type FileName = 'images';

export interface ScheduledResponse {
  hasScheduled: boolean;
}

export interface UploadResponse extends DefaultResponse {
  images: string[];
}

export interface SortParams {
  sortField: string;
  sortOrder: SortOrder;
}
