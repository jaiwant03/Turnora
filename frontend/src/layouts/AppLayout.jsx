import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';

export function AppLayout({ children }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main className="app-main">{children}</main>
      <Footer />
    </div>
  );
}
