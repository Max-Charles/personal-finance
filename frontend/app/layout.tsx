import type { Metadata } from "next";
import { AppHeader } from "@/components/organisms/AppHeader/AppHeader";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import StyledComponentsRegistry from "@/lib/registry";
import "./globals.css";

export const metadata: Metadata = {
  title: "Personal Finance",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <StyledComponentsRegistry>
          <ThemeProvider>
            <AppHeader />
            {children}
          </ThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
