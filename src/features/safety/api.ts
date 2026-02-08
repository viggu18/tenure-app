import { apiClient } from "../../services/api/client";
import { EmergencyContact, SosEvent } from "./types";

export const blockUser = async (targetId: string, reason?: string) => {
  const response = await apiClient.post("/safety/block", { targetId, reason });
  return response.data;
};

export const reportUser = async (targetId: string, bookingId?: string, reason?: string, priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL") => {
  const response = await apiClient.post("/safety/report", { targetId, bookingId, reason, priority });
  return response.data;
};

export const triggerSos = async (bookingId?: string, latitude?: number, longitude?: number, accuracy?: number): Promise<SosEvent> => {
  const response = await apiClient.post<SosEvent>("/safety/sos", { bookingId, latitude, longitude, accuracy });
  return response.data;
};

export const listEmergencyContacts = async (): Promise<EmergencyContact[]> => {
  const response = await apiClient.get<EmergencyContact[]>("/safety/emergency-contacts");
  return response.data;
};

export const addEmergencyContact = async (input: Omit<EmergencyContact, "id" | "userId">) => {
  const response = await apiClient.post<EmergencyContact>("/safety/emergency-contacts", input);
  return response.data;
};

export const updateEmergencyContact = async (contactId: string, input: Partial<Omit<EmergencyContact, "id" | "userId">>) => {
  const response = await apiClient.patch<EmergencyContact>(`/safety/emergency-contacts/${contactId}`, input);
  return response.data;
};

export const deleteEmergencyContact = async (contactId: string) => {
  await apiClient.delete(`/safety/emergency-contacts/${contactId}`);
};
