import { Ride } from '../types/rides';

export interface RideSummary {
  total: number;
  byStatus: Record<Ride['status'], number>;
  earliestAppt: string | null;
  latestAppt: string | null;
}

const initialStatusCounts: Record<Ride['status'], number> = {
  completed: 0,
  scheduled: 0,
  canceled: 0,
  pending: 0,
};

export function buildRideSummary(rides: Ride[]): RideSummary {}
