import type { ChangeEvent } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { useLanguage } from '../../features/language/useLanguage';
import ErrorBoundaryFallback from '../ErrorBoundaryFallback';
import Icon from '../icons/Icon';
import VisuallyHidden from '../VisuallyHidden';
import './_favorites-heart.scss';
import { useFavorites } from './useFavorites';

interface FavoriteHeartProps {
  id: string;
  className?: string;
}

const FavoriteHeart = ({ id, className = '' }: FavoriteHeartProps) => {
  const { language } = useLanguage();
  const { isFavorite, toggleFavorite, animate, isTogglingLoading, onReset } =
    useFavorites({ id });

  const handleChange = (event: ChangeEvent) => {
    event.stopPropagation();
    if (!isTogglingLoading) {
      toggleFavorite(id);
    }
  };

  return (
    <div className={`favorite-heart ${className}`}>
      <ErrorBoundary
        FallbackComponent={(props) => (
          <ErrorBoundaryFallback {...props} variant="mini" />
        )}
        onReset={onReset}
      >
        <label htmlFor={id} className="favorite-label">
          <Icon
            iconName="heart"
            className={`heart-icon ${animate ? 'animate' : ''}`}
          />
          <VisuallyHidden>
            {animate || isFavorite(id)
              ? language.removeFromFavorite
              : language.saveAsFavorit}
          </VisuallyHidden>
        </label>
      </ErrorBoundary>
      <input
        type="checkbox"
        id={id}
        className="visually-hidden"
        onChange={handleChange}
        checked={isFavorite(id)}
        disabled={isTogglingLoading || undefined}
      />
    </div>
  );
};

export default FavoriteHeart;
