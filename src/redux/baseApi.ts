import { createApi } from '@reduxjs/toolkit/query/react'
import axiosBaseQuery from '@/redux/axiosBaseQuery'

// Define a service using a base URL and expected endpoints
export const baseApi = createApi({
  reducerPath: 'baseApi',
  baseQuery: axiosBaseQuery(),
  // tagTypes:["USER"],
  endpoints: () => ({}),
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints