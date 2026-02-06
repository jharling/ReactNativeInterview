import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './routes/TabNavigator';

const AppContainer = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen component={TabNavigator} name="Tabs" />
    </Stack.Navigator>
  );
};

export default AppContainer;
