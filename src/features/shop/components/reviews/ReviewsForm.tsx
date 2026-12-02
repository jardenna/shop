import { useState } from 'react';
import Button from '../../../../components/Button';
import Fieldset from '../../../../components/fieldset/FieldSetNew';
import RadioTileList from '../../../../components/formElements/radioTileList/RadioTileList';
import Textarea from '../../../../components/formElements/Textarea';
import { useToast } from '../../../../components/toast/hooks/useToast';
import { useFormValidation } from '../../../../hooks/useFormValidation';
import type { ChangeInputType } from '../../../../shared/types';
import { createRatingList } from '../../../../utils/productLists';
import { useLanguage } from '../../../language/useLanguage';
import {
  useCheckReviewedQuery,
  usePostReviewsMutation,
} from '../../shopApiSlice';
import './_reviews.scss';

interface ReviewsFormProps {
  productId: string;
  initialRating?: number;
  totalStars?: number;
}

const ReviewsForm = ({
  totalStars = 5,
  initialRating = 0,
  productId,
}: ReviewsFormProps) => {
  const { language } = useLanguage();
  const { onAddToast } = useToast();

  const [visible, setVisible] = useState<string | null>(null);
  const initialState = {
    rating: initialRating,
    comment: '',
  };

  const { values, onChange, onChangeTextArea, onSubmit } = useFormValidation({
    initialState,
    callback: handleSubmit,
  });

  // Redux hooks
  const [createReview, { isLoading }] = usePostReviewsMutation();
  const { data: hasReviewed } = useCheckReviewedQuery(productId);

  // Submit handler
  async function handleSubmit() {
    const result = await createReview({
      productId,
      reviews: values,
    }).unwrap();

    if (result.success) {
      onAddToast({
        message: result.message,
      });
      setVisible(null);
    }
  }

  const handleChange = (event: ChangeInputType) => {
    onChange(event);
    setVisible('visible');
  };

  return (
    !hasReviewed?.reviewed && (
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
        className="review-form"
      >
        <Fieldset legendText={language.rateProduct} showLegendText>
          <RadioTileList
            name="rating"
            radioButtonList={createRatingList(totalStars)}
            checked={String(values.rating)}
            onChange={handleChange}
            className="reviews"
            iconName="star"
          />
        </Fieldset>

        {visible && (
          <div className={`review-textbox ${visible ? 'visible' : ''}`}>
            <Fieldset legendText={language.describeProduct}>
              <Textarea
                ariaHidden={!visible}
                value={values.comment}
                name="comment"
                id="comment"
                labelText={language.shareYourExperience}
                onChange={onChangeTextArea}
                rows={8}
              />
            </Fieldset>
            <Button type="submit" showBtnLoader={isLoading}>
              {language.shareReview}
            </Button>
          </div>
        )}
      </form>
    )
  );
};

export default ReviewsForm;
