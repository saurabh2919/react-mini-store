export const SORT_OPTIONS = [
  { value: '', label: 'Sort By', sortBy: undefined, order: undefined },
  {
    value: 'price-asc',
    label: 'Price: Low to High',
    sortBy: 'price',
    order: 'asc',
  },
  {
    value: 'price-desc',
    label: 'Price: High to Low',
    sortBy: 'price',
    order: 'desc',
  },
  {
    value: 'title-asc',
    label: 'Name: A to Z',
    sortBy: 'title',
    order: 'asc',
  },
  {
    value: 'title-desc',
    label: 'Name: Z to A',
    sortBy: 'title',
    order: 'desc',
  },
];
