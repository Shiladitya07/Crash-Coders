import { useState } from 'react';
import { AppRouter, Screen } from './components/AppRouter';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [userData, setUserData] = useState<any>(null);

  return (
    <div className="size-full bg-background min-h-screen">
      <AppRouter 
        currentScreen={currentScreen}
        setCurrentScreen={setCurrentScreen}
        userData={userData}
        setUserData={setUserData}
      />
    </div>
  );
}