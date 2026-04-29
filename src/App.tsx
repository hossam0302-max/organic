import { useState } from 'react';
import ServiceLandingPage from './pages/ServiceLandingPage';
import ServiceFormPage from './pages/ServiceFormPage';
import SuccessPage from './pages/SuccessPage';

type AppScreen = 'landing' | 'form' | 'success';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('landing');

  return (
    <>
      {screen === 'landing' && (
        <ServiceLandingPage onStartService={() => setScreen('form')} />
      )}
      {screen === 'form' && (
        <ServiceFormPage
          onCancel={() => setScreen('landing')}
          onSuccess={() => setScreen('success')}
        />
      )}
      {screen === 'success' && (
        <SuccessPage onGoHome={() => setScreen('landing')} />
      )}
    </>
  );
}
