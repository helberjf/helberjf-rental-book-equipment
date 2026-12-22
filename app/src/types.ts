// Shapes of the API's JSON responses, as the admin pages read them.

export type RentalStatus = "DRAFT" | "CONFIRMED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";

export interface ApiResult<T> {
  result: T;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface ProductUnit {
  id: number;
  identifier: string;
  available?: boolean;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  description: string | null;
  color: string | null;
  weightKg: number | null;
  heightCm: number | null;
  widthCm: number | null;
  lengthCm: number | null;
  defaultRateCents: number;
  units: ProductUnit[];
}

export interface Employee {
  id: number;
  name: string;
  contact: string | null;
  available?: boolean;
}

export interface RentalEmployee {
  id: number;
  name: string;
  costCents: number | null;
}

export interface RentalItem {
  units: ProductUnit[];
}

export interface Rental {
  id: number;
  code: string;
  status: RentalStatus;
  startAt: string;
  endAt: string;
  customer: { name: string; contact: string };
  employees: RentalEmployee[];
  items: RentalItem[];
  finalNotes: string | null;
  finalAmountCents: number;
  receivedAmountCents: number;
  remainingAmountCents: number;
  staffCostCents?: number;
}

export interface StaffBooking {
  id: number;
  title: string;
  notes: string | null;
  startAt: string;
  endAt: string;
  employee: { name: string; contact: string | null };
}

export interface CalendarEvent {
  id: number | string;
  start: string;
  end: string;
  responsibleName: string;
  responsibleContact: string | null;
  employeeNames: string[];
  equipment: string[];
  status: RentalStatus;
  staffBooking?: boolean;
}

export interface DashboardData {
  events: number;
  futureEvents: number;
  receivedAmountCents: number;
  remainingAmountCents: number;
  upcomingRentals: Rental[];
}

export interface MonthlyReport {
  totals: {
    events: number;
    futureEvents: number;
    chargedAmountCents: number;
    receivedAmountCents: number;
    remainingAmountCents: number;
    staffCostCents?: number;
  };
  rentals: Rental[];
}
