import { roleValues } from '../app/api/apiConstants';
import type { OptionWithId } from './types';

export const roleList: OptionWithId[] = roleValues.map((role) => ({
  value: role,
  label: role.toLowerCase(),
  id: role,
}));
