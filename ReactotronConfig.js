import AsyncStorage from '@react-native-async-storage/async-storage';
import Reactotron from 'reactotron-react-native';
import { reactotronRedux } from 'reactotron-redux';

Reactotron.setAsyncStorageHandler(AsyncStorage)
  .configure({
    name: 'ReactNativeTechnicalInterview',
  })
  .useReactNative({
    asyncStorage: true,
  })
  .use(reactotronRedux())
  .connect();

export default Reactotron;
