import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import AppContainer from './src/AppContainer';
import { store } from './src/redux/store';
import DeepLink from './src/routes/DeepLink';

function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <SafeAreaProvider>
          <StatusBar barStyle={'dark-content'} />
          <AppContainer />
          <DeepLink />
        </SafeAreaProvider>
      </NavigationContainer>
    </Provider>
  );
}

export default App;
