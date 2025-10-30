import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const usersApi = createApi({
	reducerPath: 'usersApi',
	tagTypes: ['Users'],
	baseQuery: fetchBaseQuery({baseUrl: 'http://localhost:8000/'}),
	endpoints: (build) => ({
		loginUser: build.mutation({
			query: (body) => ({
				url: 'auth/login',
				method: 'POST',
				body,
			}),
			invalidatesTags: [{type: 'Users', id: 'LIST'}]
		})
	})
})

export const {useLoginUserMutation} = usersApi