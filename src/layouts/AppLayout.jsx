import { useEffect } from "react";
import { Outlet } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { fetchWorkspace } from "../features/workspace/workspaceSlice";
import Sidebar from '../components/Sidebar';

export default function AppLayout() {
    const dispatch = useDispatch();
    const {status, error} = useSelector(
        (state) => state.workspace
    );
    useEffect(() => {
        dispatch(fetchWorkspace());
    }, [dispatch]);
    return (
        <div className="app-layout">
            <Sidebar/>
            <div className="app-layout--content">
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