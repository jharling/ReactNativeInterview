import { ridesData } from '../data/rides';
import { Ride } from '../types/rides';

export interface IState {
  homeCount: number;
  rides: Ride[];
  loading: boolean;
  error: string | null;
  lastUpdated: string | null;
  hydratedFromCache?: boolean;
}

export const initialState: IState = {
  homeCount: 0,
  rides: ridesData as Ride[],
  loading: false,
  error: null,
  lastUpdated: null,
  hydratedFromCache: false,
};
