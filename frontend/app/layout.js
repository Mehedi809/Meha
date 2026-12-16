import './globals.css';
import Nav from '../components/Nav';

export const metadata = {
  title: 'MEHA — Software & AI Solutions',
  description: 'MEHA builds custom software and AI services for modern businesses.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
        <footer className="footer">
          <div className="container">© {new Date().getFullYear()} MEHA. All rights reserved.</div>
        </footer>
      </body>
    </html>
  );
}
