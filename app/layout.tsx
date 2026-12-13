import type { Metadata } from 'next';
import './globals.css';
import './typography.css';
import './shopping.css';
import './mobile-studio.css';
import './home-premium.css';
import { StoreProvider } from '../components/store-provider';

export const metadata: Metadata = {
  title: 'Elastoflex — Natural Latex Mattresses & Beds',
  description: 'Shop Elastoflex natural latex mattresses, toppers, adjustable beds and headboards. Compare comfort, choose your size and find your next good night.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><StoreProvider>{children}</StoreProvider></body></html>;
}
