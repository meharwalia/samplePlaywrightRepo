export interface ProductFilterPayload {
  sortBy?: 'name' | 'price';
  order?: 'asc' | 'desc';
  category?: string;
}

export function buildProductFilterPayload(
  options: Partial<ProductFilterPayload> = {}
): ProductFilterPayload {
  return {
    sortBy: options.sortBy ?? 'name',
    order: options.order ?? 'asc',
    ...options,
  };
}
