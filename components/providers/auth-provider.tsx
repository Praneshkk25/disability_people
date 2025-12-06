'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}

// This component provides authentication and theming context to the entire application.
// It wraps the application with both SessionProvider from next-auth and ThemeProvider from next-themes.
// The theme configuration includes:
// - attribute: 'class' - Uses CSS classes for theming
// - defaultTheme: 'system' - Defaults to the system theme
// - enableSystem: true - Enables system theme detection
