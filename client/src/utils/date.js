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

export const formatWarrantyDate = (date) => {
  if (!date) {
    return '';
  }

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return '';
  }

  const day = String(parsedDate.getDate()).padStart(2, '0');
  const month = String(parsedDate.getMonth() + 1).padStart(2, '0');
  const year = parsedDate.getFullYear();

  return `${day} / ${month} / ${year}`;
};
