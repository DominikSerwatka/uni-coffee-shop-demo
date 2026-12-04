import { Outlet, ScrollRestoration } from 'react-router-dom';
import EnvBanner from '../components/EnvBanner.jsx';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-cream-50 text-coffee-900">
      <EnvBanner />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}
