import { Outlet } from 'react-router-dom';
import { Navbar } from '../Navbar';
import { AIChatbot } from '../AIChatbot';

export const PublicLayout = () => {
  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col">
      <Navbar />
      <main className="flex-grow flex flex-col">
        <Outlet />
      </main>
      <AIChatbot />
    </div>
  );
};

export default PublicLayout;
