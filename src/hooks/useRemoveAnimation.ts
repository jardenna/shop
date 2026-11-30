import { useState, type TransitionEvent } from 'react';

interface RemovingItem<T> {
  index: number;
  item: T;
}

export const useRemoveAnimation = <T extends { id: string }>() => {
  const [removingItem, setRemovingItem] = useState<RemovingItem<T> | null>(
    null,
  );

  const removingItemId = removingItem?.item.id ?? null;

  const startRemoveAnimation = (item: T, index: number) => {
    setRemovingItem({ item, index });
  };

  const handleRemoveAnimationEnd = (
    event: TransitionEvent<HTMLLIElement>,
    itemId: string,
  ) => {
    if (
      event.target === event.currentTarget &&
      event.propertyName === 'opacity' &&
      removingItemId === itemId
    ) {
      setRemovingItem(null);
    }
  };

  return {
    removingItem,
    removingItemId,
    startRemoveAnimation,
    handleRemoveAnimationEnd,
  };
};
