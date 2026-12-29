import { useEffect } from "react";
import { Outlet } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { fetchWorkspace } from "../features/workspace/workspaceSlice";
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

export default function AppLayout() {
    const dispatch = useDispatch();
    const theme = useSelector((state) => state.ui.theme);
    const {status, error} = useSelector(
        (state) => state.workspace
    );
    useEffect(() => {
        dispatch(fetchWorkspace());
    }, [dispatch]);
    useEffect(() => {
        localStorage.setItem('flowdesk-theme', theme);
    }, [theme]);
    return (
        <div className="app-layout" data-theme={theme}>
            <Sidebar/>
            <div className="app-layout--content">
                <Topbar/>
                <main className="app-layout--main">
                    {status === 'loading' && (
                        <p>Loading workspace...</p>
                    )}
                    {status === 'failed' && (
                        <p role="alert">{error}</p>
                    )}
                    {status === 'succeeded' && (
                    <Outlet/>
                    )}
                </main>
            </div>
        </div>
    );
}