import {Routes, Route} from 'react-router';
import PublicLayout from './layouts/PublicLayout';
import HomePage from './pages/HomePage';
import PricingPage from './pages/PricingPage';
import LoginPage from './pages/LoginPage';

function Page({title}) {
  return <h1 className="p-16">{title}</h1>;
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout/>}>
      <Route path="/" element={<HomePage/>} />
      <Route path="/how-it-works" element={<Page title="How it works"/>} />
      <Route path="/pricing" element={<PricingPage/>} />
      </Route>
      <Route path="/login" element={<LoginPage/>} />
      <Route path="/signup" element={<Page title="Sign up"/>} />
      <Route path="/app/dashboard" element={<Page title="Dashboard"/>} />
      <Route path="/app/board" element={<Page title="Board"/>} />
      <Route path="/app/projects" element={<Page title="Projects"/>} />
      <Route path="/app/settings" element={<Page title="Settings"/>} />
      <Route path="*" element={<Page title="404: Page  not found"/>} />
    </Routes>
  );
}