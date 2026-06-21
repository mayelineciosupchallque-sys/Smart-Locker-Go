export type LockerStatus = 'available' | 'reserved' | 'occupied' | 'maintenance';

export type LockerType = 'standard' | 'large_architecture' | 'special_tools';

export type UserRole = 'student' | 'teacher' | 'staff';

export interface User {
  id: string;
  name: string;
  code: string;
  email: string;
  role: UserRole;
  career?: string;
  avatarUrl?: string;
}

export interface Locker {
  id: string;
  number: string;
  building: string;
  floor: number;
  status: LockerStatus;
  type: LockerType;
  sizeDescription: string; // e.g. "Maquetas y Planos (Arquitectura)", "Mochilas y Laptops"
  assignedUserId?: string;
  assignedUserName?: string;
  currentReservationId?: string;
}

export interface Reservation {
  id: string;
  lockerId: string;
  lockerNumber: string;
  building: string;
  userId: string;
  userName: string;
  userCode: string;
  startTime: string; // ISO string
  endTime: string; // ISO string
  status: 'active' | 'completed' | 'expired';
  qrCodeValue: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning';
  timestamp: string;
}

export interface LockerLog {
  id: string;
  timestamp: string;
  lockerId: string;
  lockerNumber: string;
  building: string;
  userId: string;
  userName: string;
  userCode: string;
  action: 'reserve' | 'open' | 'close' | 'release' | 'maintenance_start' | 'maintenance_end';
  details: string;
}

export interface BuildingInfo {
  id: string;
  name: string;
  description: string;
  icon: string;
  totalLockers: number;
}
