export interface PaginationRequest {
  page: number;
  limit: number;
  search?: string;
}

export interface PaginationResponse<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
}
