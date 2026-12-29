import { useEffect } from 'react';
import {Routes, Route, Navigate, useLocation} from 'react-router';
import PublicLayout from './layouts/PublicLayout';
import HomePage from './pages/HomePage';
import PricingPage from './pages/PricingPage';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';
import AppLayout from './layouts/AppLayout';
import DashboardPage from './pages/DashboardPage';
import BoardPage from './pages/BoardPage';
import ProjectsPage from './pages/ProjectsPage';
import SettingsPage from './pages/SettingsPage';

function Page({title}) {
  return <h1 className="p-16">{title}</h1>;
}

const titles = {
  '/': 'Home',
  '/pricing': 'Pricing',
  '/login': 'Sign in',
  '/signup': 'Sign up',
  '/how-it-works': 'How it works',
  '/app/dashboard': 'Dashboard',
  '/app/board': 'Board',
  '/app/projects': 'Projects',
  '/app/inbox': 'Inbox',
  '/app/settings': 'Settings',
};
export default function App() {
  const {pathname} = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    document.title =
    (titles[path] || 'Page not found') + ' | FlowDesk';
  }, [pathname]);
  return (
    <Routes>
      <Route element={<PublicLayout/>}>
      <Route path="/" element={<HomePage/>} />
      <Route path="/how-it-works" element={<Navigate to="/#how-it-works" replace/>} />
      <Route path="/pricing" element={<PricingPage/>} />
      </Route>
      <Route path="/login" element={<LoginPage/>} />
      <Route path="/signup" element={<Page title="Sign up"/>} />
      <Route element={<ProtectedRoute/>}>
      <Route element={<AppLayout/>}>
      <Route path="/app/dashboard" element={<DashboardPage/>} />
      <Route path="/app/board" element={<BoardPage/>} />
      <Route path="/app/projects" element={<ProjectsPage />} />
      <Route path="/app/inbox" element={<Page title="Inbox"/>} />
      <Route path="/app/settings" element={<SettingsPage/>} />
      </Route>
      </Route>
      <Route path="*" element={<Page title="404: Page  not found"/>} />
    </Routes>
  );
}