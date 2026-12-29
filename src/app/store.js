import {configureStore} from '@reduxjs/toolkit';
import uiReducer from '../features/ui/uiSlice';
import authReducer from '../features/auth/authSlice';
import workspaceReducer from '../features/workspace/workspaceSlice';
import persistMiddleware from './persistMiddleware';

export const store = configureStore({
    reducer: {
        ui: uiReducer,
        auth: authReducer,
        workspace: workspaceReducer,
    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(persistMiddleware),
});