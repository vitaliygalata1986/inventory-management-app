const months = [
  'Янв',
  'Фев',
  'Мар',
  'Апр',
  'Май',
  'Июн',
  'Июл',
  'Авг',
  'Сен',
  'Окт',
  'Ноя',
  'Дек',
];

const padNumber = (value) => String(value).padStart(2, '0');

export const formatShortDate = (dateString) => {
  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  const day = padNumber(date.getDate());
  const month = padNumber(date.getMonth() + 1);

  return `${day} / ${month}`;
};

export const formatLongDate = (dateString) => {
  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  const day = padNumber(date.getDate());
  const month = months[date.getMonth()];
  const year = date.getFullYear();

  return `${day} / ${month} / ${year}`;
};

export const formatWarrantyDate = (dateString) => {
  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  const day = padNumber(date.getDate());
  const month = padNumber(date.getMonth() + 1);
  const year = date.getFullYear();

  return `${day} / ${month} / ${year}`;
};
