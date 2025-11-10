import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { rtkBaseQueryWithEncryption } from "../BaseQuery";

export const accountApi = createApi({
    reducerPath: "accountApi", // unique key for Redux store
    baseQuery: rtkBaseQueryWithEncryption,
    endpoints: (builder) => ({
        getAccountDetails: builder.query({
            query: () => ({
                url: "/um-api/v1/sub/details",
                method: "GET",
            }),
            // transformResponse: (response) => response, 
        }),
        createSubAccount: builder.mutation({
            query: ({ email, Type }) => {
                const data = { email, Type };
                return {
                    url: "/um-api/v1/sub/create",
                    method: "POST",
                    body: data,
                };
            },
            transformResponse: (response) => response,
        }),
    }),
});

// Export hooks for components
export const {
    useGetAccountDetailsQuery,
    useCreateSubAccountMutation,
} = accountApi;
