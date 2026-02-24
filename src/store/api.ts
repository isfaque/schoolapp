import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Define a type for the query arguments
interface GetUsersArgs {
    limit: number;
    skip: number;
    search?: string;
}

// Define the response type matching DummyJSON users API structure
interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    gender: string;
    image: string;
    age: number;
    // other fields omitted for brevity
}

interface GetUsersResponse {
    users: User[];
    total: number;
    skip: number;
    limit: number;
}

export const usersApi = createApi({
    reducerPath: 'usersApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/' }),
    endpoints: (builder) => ({
        getUsers: builder.query<GetUsersResponse, GetUsersArgs>({
            query: ({ limit, skip, search }) => {
                if (search) {
                    return `users/search?q=${search}&limit=${limit}&skip=${skip}`;
                }
                return `users?limit=${limit}&skip=${skip}`;
            },
        }),
    }),
});

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useGetUsersQuery } = usersApi;
