import { createSlice } from "@reduxjs/toolkit";
import type { User } from "../types/user.types";

const initialState: User = {
	id: 0,
	name: '',
	password: '',
	email: '',
	role: 'student',
}

const userSlice = createSlice({
	name: 'user',
	initialState,
	reducers: {
		storeUser(state, action) {
			state = action.payload
			console.log(state)
		}
	}
})

export const {storeUser} = userSlice.actions
export default userSlice.reducer