import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RideList from '../screens/RideList';
import { RidesStackParamList } from '../types/types';

const Stack = createNativeStackNavigator<RidesStackParamList>();

const RidesStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="RideList" component={RideList} />
    </Stack.Navigator>
  );
};

export default RidesStack;
