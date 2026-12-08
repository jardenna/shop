import { isValidObjectId } from 'mongoose';
import { t } from '../utils/translator.js';

const checkId =
  (paramName = 'id') =>
  (req, res, next) => {
    if (!isValidObjectId(req.params[paramName])) {
      const error = new Error(t('resourceNotFound', req.lang));
      error.statusCode = 400;

      return next(error);
    }

    next();
  };

export default checkId;
