/**
 * ============================================================================
 *  App.tsx — дохилии асосии барномаи Hamroh Express (React Native)
 * ============================================================================
 *
 *  Мувофиқи __root.tsx аз лоиҳаи веб:
 *    - QueryClientProvider (@tanstack/react-query)
 *    - LanguageProvider (i18n — 3 забон)
 *    - AuthProvider (session management)
 *    - SafeAreaProvider (react-native-safe-area-context)
 *    - AppNavigator (навигатсия)
 *    - GestureHandler (reanimated)
 *
 *  Ҳангоми муҳоҷират ба Supabase, танҳо service layer-ро иваз мекунем.
 *  Ин файл тағйир намегардад.
 * ============================================================================
 */
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { LanguageProvider } from '@/i18n/LanguageContext';
import { AuthProvider } from '@/context/AuthContext';
import { AppNavigator } from '@/navigation/AppNavigator';

// React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
    },
  },
});

function App(): React.JSX.Element {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <LanguageProvider>
              <AppNavigator />
            </LanguageProvider>
          </AuthProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default App;
