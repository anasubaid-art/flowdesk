import {configureStore} from '@reduxjs/toolkit';
import uiReducer from '../features/ui/uiSlice';
import authReducer from '../features/auth/authSlice';
import workspaceReducer from '../features/workspace/workspaceSlice';

export const store = configureStore({
    reducer: {
        ui: uiReducer,
        auth: authReducer,
        workspace: workspaceReducer,
    },
});