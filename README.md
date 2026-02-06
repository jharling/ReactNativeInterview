# React Native Technical Interview

This is a comprehensive React Native project designed for conducting technical interviews with senior developers.

## 📋 Interview Setup

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

Verify the app boots cleanly on both iOS and Android before starting interviews:

1. Run `yarn start` (Metro) – no redbox or bundling errors.
2. In a second terminal run `yarn ios` (after `bundle exec pod install` on first setup) – confirm Home screen renders.
3. Run `yarn android` – confirm same initial UI and no yellow warnings.
4. Tap through Home, Rides, Users tabs to ensure navigation works and no runtime exceptions.

> ⚠️ **Important: Verify Reactotron is connected before the interview.** This project uses Reactotron for observing Redux actions, state transitions, and AsyncStorage hydration.
>
> Checklist:
>
> - Open the Reactotron desktop app before starting Metro.
> - Launch the app; expect a connection log and incoming actions.
> - Inspect the Redux tab.
>
> Troubleshooting:
>
> - No connection: restart Reactotron, ensure same network, re-run the app.
> - Confirm `ReactotronConfig.js` is imported once at startup (add `import './ReactotronConfig';` near top of `index.js` or `App.tsx` if missing).
> - Emulator networking issues (Android): if needed run `adb reverse tcp:9090 tcp:9090` for default port.
> - Clear caches: `watchman watch-del-all` and restart Metro.
>
> Having Reactotron ready lets the interviewer observe state evolution without polluting code with temporary logs.

## 🎯 Interview Resources

- The app includes a simple Redux setup and navigation for interview exercises

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.
