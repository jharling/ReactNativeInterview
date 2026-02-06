import { NavigatorScreenParams } from '@react-navigation/native';

export type Role = 'user' | 'admin' | 'support';

export interface AuthState {
  isAuthenticated: boolean;
  role: Role;
  loading: boolean;
}

export type RootParamList = {
  Tabs: NavigatorScreenParams<TabsParamList>;
};

export type HomeStackParamList = {
  Home: undefined;
};

export type RidesStackParamList = {
  RideList: undefined;
};

export type UserStackParamList = {
  UserScreen: undefined;
};

export type TabsParamList = {
  Home: NavigatorScreenParams<HomeStackParamList>;
  Rides: NavigatorScreenParams<RidesStackParamList>;
  Users: NavigatorScreenParams<UserStackParamList>;
};
