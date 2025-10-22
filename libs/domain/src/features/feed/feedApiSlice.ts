import { createApi } from '@reduxjs/toolkit/query';
import type { BaseQueryFn } from '@reduxjs/toolkit/query';
import type { ApiClient, ApiResult, FeedResponse, SearchResponse } from '@obm/api-client';
import type { Services } from '../../services';

// Custom base query that uses the injected apiClient
// Each endpoint provides a function that knows how to call the apiClient
const apiClientBaseQuery: BaseQueryFn<
  (apiClient: ApiClient) => Promise<ApiResult<unknown>>,
  unknown,
  string
> = async (queryFn, api) => {
  const services = api.extra as Services;
  const { apiClient } = services;

  try {
    const result = await queryFn(apiClient);
    if (result.error) {
      return { error: result.error };
    }
    return { data: result.data };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
};

export const feedApi = createApi({
  reducerPath: 'feedApi',
  baseQuery: apiClientBaseQuery,
  endpoints: builder => ({
    getFeed: builder.query<FeedResponse, void>({
      query: () => apiClient => apiClient.getFeed(),
    }),
    searchFeed: builder.query<SearchResponse, string>({
      query: searchQuery => apiClient => apiClient.searchFeed(searchQuery),
    }),
  }),
});
