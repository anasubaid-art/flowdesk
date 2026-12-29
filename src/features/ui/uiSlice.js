import {createSlice} from '@reduxjs/toolkit';

const savedTheme = localStorage.getItem('flowdesk-theme');
const initialState = {
    theme: savedTheme === 'dark' ? 'dark' : 'light',
};
const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        toggleTheme: (state) => {
            state.theme = state.theme === 'light'
            ? 'dark'
            : 'light';
        },
    },
});

export const {toggleTheme} = uiSlice.actions;
export default uiSlice.reducer;