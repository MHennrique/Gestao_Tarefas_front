import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/context/AuthContext'; // Importe o AuthProvider

const App = () => {
  return (
    // Envolva o AppNavigator com o AuthProvider
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
};

export default App;

/*import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';

const App = () => {
  return <AppNavigator />;
};

export default App;
*/
