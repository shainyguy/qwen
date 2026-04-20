import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { TelegramChat } from '../components/TelegramChat';
import { Outlet } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        {children}
      </main>
      <Footer />
      <TelegramChat />
    </div>
  );
};
