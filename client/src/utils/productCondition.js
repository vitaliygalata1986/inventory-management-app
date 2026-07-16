export const PRODUCT_CONDITION_LABELS = {
  new: 'новый',
  used: 'Б / У',
};

export const getProductConditionLabel = (conditionName) => {
  return (
    PRODUCT_CONDITION_LABELS[conditionName] ||
    conditionName ||
    'Состояние не указано'
  );
};
