import { useEffect } from 'react';
import AppRoutes from './routes/AppRoutes';
import { initScrollReveal } from './lib/reveal';
import { SampleModeProvider } from './lib/sample';
import { ToastProvider } from './components/ui/toast';

// Landing page: src/pages/HomePage.tsx · Page inventory: src/routes/registry.ts
// Backend integration points: src/lib/api/endpoints.ts
export default function App() {
  // One global scroll-reveal observer for every page (see src/lib/reveal.ts).
  useEffect(() => initScrollReveal(), []);
  return (
    <SampleModeProvider>
      <ToastProvider>
        <AppRoutes />
      </ToastProvider>
    </SampleModeProvider>
  );
}
