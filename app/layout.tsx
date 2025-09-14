import "../styles/globals.css";
import PayPalProvider from "./providers/PayPalProvider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <PayPalProvider>{children}</PayPalProvider>
      </body>
    </html>
  );
}
