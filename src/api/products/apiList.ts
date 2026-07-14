import { ProductContextPath } from './contextPath';

export const ProductApiList = {
  getInventoryPage: ProductContextPath.INVENTORY,
  getItemDetail: (id: string) => `${ProductContextPath.ITEM_DETAIL}?id=${id}`,
} as const;
