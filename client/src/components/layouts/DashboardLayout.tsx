import { Outlet } from 'react-router-dom';
import { Navbar } from '../Navbar';
import { Sidebar } from '../Sidebar';
import { AIChatbot } from '../AIChatbot';

export const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col">
      <Navbar />
      <div className="flex flex-grow max-w-content w-full mx-auto px-6 lg:px-10 py-8 gap-8">
        <Sidebar />
        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>
      <AIChatbot />
    </div>
  );
};

export default DashboardLayout;
