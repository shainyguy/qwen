import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { TelegramChat } from '../components/TelegramChat';
import { Outlet } from 'react-router-dom';

export const Layout: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        <Outlet />
      </main>
      <Footer />
      <TelegramChat />
    </div>
  );
};
