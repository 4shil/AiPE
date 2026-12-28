import type { Metadata } from 'next';
import './katex.generated.css';
import './globals.css';
import './workspace.css';
import './layout-editor.css';
export const metadata: Metadata = {
  title: 'AiPE · Artificial Intelligence for Power Electronics',
  description: 'Intelligent electronics engineering. Artificial Intelligence for Power Electronics.',
  icons: { icon: '/brand/openpe-mark.svg' },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
