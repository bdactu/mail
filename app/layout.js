import "./globals.css";

export const metadata = {
  title: "BD Actu Mail",
  description: "La messagerie officielle de BD Actu.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
