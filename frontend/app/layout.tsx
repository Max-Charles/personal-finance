import type { Metadata } from "next";
import { AppHeader } from "@/components/organisms/AppHeader/AppHeader";
import { FinanceProvider } from "@/components/providers/FinanceProvider";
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
            <FinanceProvider>
              <AppHeader />
              {children}
            </FinanceProvider>
          </ThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
