import "./globals.css";

export const metadata = {
  title: "KTCS",
  description: "Krishna Techno Core Solutions",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="overflow-x-hidden bg-[#0b1220] text-white">
        {children}
      </body>
    </html>
  );
}