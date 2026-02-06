import { useAppSelector } from './hooks';
import { IState } from './state';

export const useReduxState = () => useAppSelector((state: IState) => state);
