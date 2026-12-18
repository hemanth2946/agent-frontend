export interface CollectionResponse<T> {
  success: true;
  data: T;
}

export interface CollectionList<T> extends CollectionResponse<T[]> {
  total: number;
  page: number;
  limit: number;
}
