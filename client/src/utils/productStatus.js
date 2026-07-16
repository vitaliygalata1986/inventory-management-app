export const PRODUCT_STATUS_LABELS = {
  available: 'Свободен',
  in_repair: 'В ремонте',
};

export const getProductStatusLabel = (statusName) => {
  return PRODUCT_STATUS_LABELS[statusName] || statusName || 'Статус не указан';
};

export const getProductStatusModifier = (statusName) => {
  return statusName === 'available' ? 'available' : 'repair';
};
