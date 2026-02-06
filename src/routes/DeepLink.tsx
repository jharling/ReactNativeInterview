import { useNavigation } from '@react-navigation/native';
import { useCallback, useEffect } from 'react';
import { Linking } from 'react-native';

const DeepLink = () => {
  const navigation = useNavigation();

  const handleDeepLink = useCallback(
    ({ url }: { url: string }) => {
      if (url) {
        const splitUrl = url.split('rideapp://')[1].split('?');
        const path = splitUrl[0];

        // Put your solution here
        console.log('Navigating to path:', path);
        navigation.navigate(path as never);
      }
    },
    [navigation],
  );

  useEffect(() => {
    const handleInitialLink = async () => {
      const url = (await Linking.getInitialURL()) || undefined;

      if (url) {
        console.log('App opened with URL:', url);
        handleDeepLink({ url });
      }
    };

    handleInitialLink();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    Linking.removeAllListeners('url');
    Linking.addEventListener('url', handleDeepLink);
  }, [handleDeepLink]);

  return null;
};

export default DeepLink;
