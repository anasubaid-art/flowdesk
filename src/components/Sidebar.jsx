import { NavLink, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";
import Logo from "./Logo";
import dashboardIcon from '../assets/icons/dashboard.svg';
import boardIcon from '../assets/icons/board.svg';
import folderIcon from '../assets/icons/folder.svg';
import inboxIcon from '../assets/icons/inbox.svg';
import settingsIcon from '../assets/icons/settings.svg';
import logoutIcon from '../assets/icons/logout.svg';

const links = [
    { title: 'Dashboard', path: '/app/dashboard', icon: dashboardIcon },
    { title: 'Board', path: '/app/board', icon: boardIcon },
    { title: 'Projects', path: '/app/projects', icon: folderIcon },
    { title: 'Inbox', disabled: true, icon: inboxIcon },
    { title: 'Settings', path: '/app/settings', icon: settingsIcon },
];

export default function Sidebar() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const projects = useSelector(
        (state) => state.workspace.projects
    );

    function handleLogout() {
        localStorage.removeItem('flowdesk-auth');
        sessionStorage.removeItem('flowdesk-auth');

        dispatch(logout());
        navigate('/login', { replace: true });
    }

    return (
        <aside className="sidebar">
            <div className="sidebar--logo">
                <Logo />
            </div>
            <div className="sidebar--workspace">
                <div className="sidebar--workspace-icon">0</div>
                <div className="sidebar--workspace-info">
                    <strong>Ocyber Team</strong>
                    <span>Workspace</span>
                </div>
            </div>
            <nav className="sidebar--nav">
                {links.map((link) => {
                    const content = (
                        <>
                        <img src={link.icon} alt="" className="sidebar--icon"/>
                        <span className="sidebar--link-text">
                            {link.title}
                        </span>
                        </>
                    );
                    if (link.disabled) {
                        return (
                            <span key={link.title} className="sidebar--link" role="link" aria-disabled="true" title={link.title} aria-label={link.title}>
                                {content}
                            </span>
                        );
                    }
                    return (
                        <NavLink key={link.path} to={link.path} title={link.title} aria-label={link.title} className={({isActive}) =>
                        `sidebar--link ${isActive ? 'active' : ''}`
                    }>
                        {content}
                    </NavLink>
                    );
                })}
            </nav>
            <div className="sidebar--projects">
                <h3>Projects</h3>
                {projects.map((project) => (
                    <div
                        key={project.id}
                        className="sidebar--project">
                        <span className="sidebar--dot" style={{ backgroundColor: project.color }} />
                        {project.name}
                    </div>
                ))}
            </div>
            <button title="Logout" aria-label="Logout" type="button" className="sidebar--logout" onClick={handleLogout}>
                <img src={logoutIcon} alt="" className="sidebar--icon" />
                <span className="sidebar--link-text">
                    Logout
                </span>
            </button>
        </aside>
    );
}