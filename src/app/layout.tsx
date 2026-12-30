import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Local Trades Ops",
  description: "Simple job management for independent tradespeople",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="bg-white shadow-sm border-b">
          <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
            <h1 className="text-xl font-bold text-blue-700">Local Trades Ops</h1>
            <div className="space-x-4">
              <a href="/" className="hover:text-blue-600">Dashboard</a>
              <a href="/jobs" className="hover:text-blue-600">Jobs</a>
              <a href="/request" className="hover:text-blue-600">Request Service</a>
            </div>
          </div>
        </nav>
        <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
