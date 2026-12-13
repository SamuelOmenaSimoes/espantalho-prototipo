import "@fontsource-variable/manrope";
import "./style.css";
import "./premium.css";
export const metadata = { icons: { icon: "/logo.webp" } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
