export type EmergencyContact = {
  id: string;
  userId: string;
  name: string;
  phone: string;
  relationship?: string | null;
  isPrimary: boolean;
};

export type SosEvent = {
  id: string;
  userId: string;
  bookingId?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  accuracy?: number | null;
  status: "ACTIVE" | "RESOLVED" | "CANCELLED";
  triggeredAt: string;
};
