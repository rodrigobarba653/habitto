import type { Metadata } from "next";
import type { ReactNode } from "react";
import { QueryProvider } from "@habitto/api/query";
import { Providers } from "../components/onboarding/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Habitto",
  description: "Property management for building administrators.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <div className="app-shell">
          <QueryProvider>
            <Providers>{children}</Providers>
          </QueryProvider>
        </div>
      </body>
    </html>
  );
}
