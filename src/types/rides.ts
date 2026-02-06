export interface Location {
  facilityName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface Ride {
  id: string;
  status: 'completed' | 'scheduled' | 'canceled' | 'pending';
  puTime?: string;
  pickup: Location;
  doTime?: string;
  dropOff: Location;
  appointmentTime: string;
  dateOfTrip?: string;
}

export type RideStatus = Ride['status'];

export interface RideFilters {
  status: RideStatus | 'all';
  searchText: string;
  dateRange?: {
    start: Date;
    end: Date;
  };
}

export interface FilterCounts {
  all: number;
  completed: number;
  scheduled: number;
  canceled: number;
  pending: number;
}
