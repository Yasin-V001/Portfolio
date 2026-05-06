import "./globals.css";

export const metadata = {
  title: "Yasin's Portfolio",
  description: "Yasin Varan's Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/assets/icon.png" />
      </head>
      <body className="cursor-none">{children}</body>
    </html>
  );
}
