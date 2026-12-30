import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router";
import { toggleTheme } from "../features/ui/uiSlice";
import { logout } from "../features/auth/authSlice";
import searchIcon from '../assets/icons/search.svg';
import bellIcon from '../assets/icons/bell.svg';
import moonIcon from '../assets/icons/moon.svg';

export default function Topbar({
    onToggleSidebar,
    collapsed,
    isMobile,
}) {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const user = useSelector((state) => state.auth.user);
    const theme = useSelector((state) => state.ui.theme);
    const activities = useSelector(
        (state) => state.workspace.activities
    );
    const tasks = useSelector(
        (state) => state.workspace.tasks
    );
    const projects = useSelector(
        (state) => state.workspace.projects
    );
    const [search, setSearch] = useState('');
    const [menu, setMenu] = useState('');

    const searchRef = useRef(null);
    const topbarRef = useRef(null);

    const pageName = location.pathname.split('/').pop();
    const initials = user?.name
        ?.trim()
        .split(/\s+/)
        .map((word) => word[0])
        .join('')
        .toUpperCase();

    const filteredTasks = tasks.filter((task) =>
        task.title.toLowerCase().includes(
            search.trim().toLowerCase()
        )
    );
    const filteredProjects = projects.filter((project) =>
        project.name.toLowerCase().includes(
            search.trim().toLowerCase()
        )
    );
    useEffect(() => {
        function handleKeyboard(event) {
            if (
                (event.ctrlKey || event.metaKey) &&
                event.key.toLowerCase() === 'k'
            ) {
                event.preventDefault();
                searchRef.current?.focus();
                setMenu('search');
            }

            if (event.key === 'Escape') {
                setMenu('');
                searchRef.current?.blur();
            }
        }
        function handleOutsideClick(event) {
            if (!topbarRef.current?.contains(event.target)) {
                setMenu('');
            }
        }
        document.addEventListener('keydown', handleKeyboard);
        document.addEventListener('mousedown', handleOutsideClick);
        return () => {
            document.removeEventListener('keydown', handleKeyboard);
            document.removeEventListener(
                'mousedown',
                handleOutsideClick
            );
        };
    }, []);
    function handleLogout() {
        localStorage.removeItem('flowdesk-auth');
        sessionStorage.removeItem('flowdesk-auth');

        dispatch(logout());
        navigate('/login', { replace: true });
    }
    return (
        <header className="topbar" ref={topbarRef}>
            <button
                type="button"
                className="topbar--toggle"
                onClick={onToggleSidebar}
                aria-label={
                    isMobile
                        ? 'Open sidebar'
                        : collapsed
                            ? 'Expand sidebar'
                            : 'Collapse sidebar'
                }
                aria-expanded={isMobile ? undefined : !collapsed}
            >
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    {isMobile ? (
                        <>
                            <path d="M3 6h18" />
                            <path d="M3 12h18" />
                            <path d="M3 18h18" />
                        </>
                    ) : (
                        <>
                            <rect
                                x="3"
                                y="3"
                                width="18"
                                height="18"
                                rx="2"
                            />
                            <path d="M9 3v18" />
                        </>
                    )}
                </svg>
            </button>
            <div className="topbar--breadcrumb">
                <span>Ocyber Team</span>
                <span>›</span>
                <strong>{pageName}</strong>
            </div>
            <div className="topbar--actions">
                <div className="topbar--search">
                    <img src={searchIcon} alt="" />
                    <input ref={searchRef}
                        type="search"
                        placeholder={isMobile ? 'Search' : 'Search tasks and projects'}
                        aria-label="Search  tasks and projects"
                        value={search}
                        onFocus={() => setMenu('search')}
                        onChange={(event) => {
                            setSearch(event.target.value);
                            setMenu('search');
                        }} />
                    <kbd>Ctrl K</kbd>
                    {menu === 'search' && search.trim() && (
                        <div className="topbar--dropdown">
                            {filteredTasks.map((task) => (
                                <div className="topbar--result" key={task.id}>
                                    <strong>{task.title}</strong>
                                    <small>Task</small>
                                </div>
                            ))}
                            {filteredProjects.map((project) => (
                                <div className="topbar--result" key={project.id}>
                                    <strong>{project.name}</strong>
                                    <small>Project</small>
                                </div>
                            ))}
                            {!filteredTasks.length &&
                                !filteredProjects.length && (
                                    <p>No results found.</p>
                                )}
                        </div>
                    )}
                </div>
                <div className="topbar--notification">
                    <button type="button" className="topbar--icon" aria-label="Notifications" aria-expanded={menu === 'notifications'} onClick={() =>
                        setMenu(
                            menu === 'notifications'
                                ? ''
                                : 'notifications'
                        )
                    }>
                        <img src={bellIcon} alt="" />
                        {activities.length > 0 && (
                            <span className="topbar--badge" />
                        )}
                    </button>
                    {menu === 'notifications' && (
                        <div className="topbar--dropdown">
                            <h3>Notifications</h3>
                            {activities.length === 0 && (
                                <p>No notification yet.</p>
                            )}
                            {activities.slice(0, 5).map((activity) => (
                                <div key={activity.id} className="topbar--result">
                                    <strong>
                                        {activity.userName}
                                    </strong>
                                    <p>{activity.description}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                <button type="button" className="topbar--icon" aria-label="Toggle theme" onClick={() => dispatch(toggleTheme())}>
                    {theme === 'light' ? (
                        <img src={moonIcon} alt="" />
                    ) : (
                        <span>☀</span>
                    )}
                </button>
                <div className="topbar--profile">
                    <button type="button" className="topbar--avatar" aria-label="User profile" aria-expanded={menu === 'profile'} onClick={() =>
                        setMenu(
                            menu === 'profile'
                                ? ''
                                : 'profile'
                        )
                    }>
                        {initials}
                    </button>
                    {menu === 'profile' && (
                        <div className="topbar--dropdown">
                            <strong>{user?.name}</strong>
                            <p>{user?.email}</p>
                            <button type="button" onClick={() => {
                                navigate('/app/settings');
                                setMenu('');
                            }}>
                                Settings
                            </button>
                            <button type="button" onClick={handleLogout}>
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}