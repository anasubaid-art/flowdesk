import { createSlice } from '@reduxjs/toolkit';

const savedTheme = localStorage.getItem('flowdesk-theme');

const preference = ['light', 'dark', 'system'].includes(
    savedTheme
)
    ? savedTheme
    : 'light';

const systemTheme = window.matchMedia(
    '(prefers-color-scheme: dark)'
).matches
    ? 'dark'
    : 'light';

const initialState = {
    theme: preference === 'system'
        ? systemTheme
        : preference,

    themePreference: preference,
};

const uiSlice = createSlice({
    name: 'ui',
    initialState,

    reducers: {
        toggleTheme: (state) => {
            state.theme =
                state.theme === 'light'
                    ? 'dark'
                    : 'light';

            state.themePreference = state.theme;
        },

        setTheme: (state, action) => {
            const { preference, resolvedTheme } =
                action.payload;

            state.themePreference = preference;
            state.theme = resolvedTheme;
        },

        setSystemTheme: (state, action) => {
            if (state.themePreference === 'system') {
                state.theme = action.payload;
            }
        },
    },
});

export const {
    toggleTheme,
    setTheme,
    setSystemTheme,
} = uiSlice.actions;

export default uiSlice.reducer;