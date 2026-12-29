import { useEffect, useState, useRef } from "react";
import { Outlet, useLocation } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { fetchWorkspace } from "../features/workspace/workspaceSlice";
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import UndoToast from '../components/UndoToast';
import ProjectsSkeleton from '../components/ProjectsSkeleton';
import { setSystemTheme } from '../features/ui/uiSlice';
import { loginSuccess } from '../features/auth/authSlice';

export default function AppLayout() {
    const dispatch = useDispatch();
    const location = useLocation();
    const drawerRef = useRef(null);
    const { theme, themePreference } = useSelector(
        (state) => state.ui
    );

    const currentUser = useSelector(
        (state) => state.auth.user
    );

    const workspaceUsers = useSelector(
        (state) => state.workspace.users
    );
    const { status, error } = useSelector(
        (state) => state.workspace
    );
    const [collapsed, setCollapsed] = useState(() => {
        return localStorage.getItem('flowdesk-sidebar') === 'true';
    });
    const [isMobile, setuIsMobile] = useState(() => {
        return window.innerWidth < 1024;
    });
    useEffect(() => {
        dispatch(fetchWorkspace());
    }, [dispatch]);
    useEffect(() => {
        localStorage.setItem(
            'flowdesk-theme',
            themePreference
        );
    }, [themePreference]);

    useEffect(() => {
        const media = window.matchMedia(
            '(prefers-color-scheme: dark)'
        );

        function handleSystemTheme() {
            dispatch(
                setSystemTheme(
                    media.matches ? 'dark' : 'light'
                )
            );
        }

        handleSystemTheme();

        media.addEventListener('change', handleSystemTheme);

        return () => {
            media.removeEventListener(
                'change',
                handleSystemTheme
            );
        };
    }, [dispatch, themePreference]);

    useEffect(() => {
        if (!currentUser) return;

        const profile = workspaceUsers.find(
            (user) =>
                String(user.id) === String(currentUser.id)
        );

        if (!profile) return;

        if (
            currentUser.name === profile.name &&
            currentUser.email === profile.email &&
            currentUser.avatar === profile.avatar &&
            currentUser.jobTitle === profile.jobTitle &&
            currentUser.timeZone === profile.timeZone
        ) {
            return;
        }

        const updatedUser = {
            ...currentUser,
            name: profile.name,
            email: profile.email,
            avatar: profile.avatar,
            jobTitle: profile.jobTitle,
            timeZone: profile.timeZone,
        };

        dispatch(loginSuccess(updatedUser));

        const storage = localStorage.getItem('flowdesk-auth')
            ? localStorage
            : sessionStorage;

        const { avatar, ...sessionUser } = updatedUser;

        storage.setItem(
            'flowdesk-auth',
            JSON.stringify(sessionUser)
        );
    }, [workspaceUsers, currentUser, dispatch]);
    useEffect(() => {
        localStorage.setItem(
            'flowdesk-sidebar',
            String(collapsed)
        );
    }, [collapsed]);
    useEffect(() => {
        function handleResize() {
            setuIsMobile(window.innerWidth < 1024);
        }
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);
    useEffect(() => {
        drawerRef.current?.close();
    }, [location.pathname]);
    function handleSidebarToggle() {
        if (isMobile) {
            drawerRef.current?.showModal();
        } else {
            setCollapsed((previous) => !previous);
        }
    }
    return (
        <div
            className={`app-layout ${collapsed && !isMobile
                ? 'app-layout--collapsed'
                : ''
                }`}
            data-theme={theme}
        >
            {isMobile ? (
                <dialog
                    ref={drawerRef}
                    className="mobile-sidebar"
                    aria-label="Navigation menu"
                    onClick={(event) => {
                        if (event.target === drawerRef.current) {
                            drawerRef.current.close();
                        }
                    }}
                >
                    <button
                        type="button"
                        className="mobile-sidebar--close"
                        onClick={() => drawerRef.current.close()}
                        aria-label="Close sidebar"
                    >
                        ×
                    </button>

                    <Sidebar />
                </dialog>
            ) : (
                <Sidebar />

            )}
            <UndoToast />
            <div className="app-layout--content">
                <Topbar
                    onToggleSidebar={handleSidebarToggle}
                    collapsed={collapsed}
                    isMobile={isMobile}
                />

                <main className="app-layout--main">
                    {(status === 'idle' || status === 'loading') && (
                        location.pathname === '/app/projects'
                            ? <ProjectsSkeleton />
                            : <p>Loading workspace...</p>
                    )}

                    {status === 'failed' && (
                        <p role="alert">{error}</p>
                    )}

                    {status === 'succeeded' && (
                        <Outlet />
                    )}
                </main>
            </div>
        </div>
    );
}
