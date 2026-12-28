import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: JSON.parse(
        localStorage.getItem('flowdesk-auth') ||
        sessionStorage.getItem('flowdesk-auth') ||
        'null'
    ),
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginSuccess: (state, action) => {
            state.user = action.payload;
        },
        logout: (state) => {
            state.user = null;
        },
    },
});

export const {loginSuccess, logout} = authSlice.actions;
export default authSlice.reducer;