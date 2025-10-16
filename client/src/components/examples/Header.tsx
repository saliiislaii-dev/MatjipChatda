import { useState } from 'react';
import Header from '../Header';

export default function HeaderExample() {
  const [isDark, setIsDark] = useState(false);
  
  return (
    <Header 
      isDark={isDark}
      toggleTheme={() => setIsDark(!isDark)}
      onNavigateToAdmin={() => console.log('Navigate to admin')}
    />
  );
}
