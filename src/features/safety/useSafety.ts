import { useCallback, useEffect, useMemo, useState } from "react";
import { EmergencyContact } from "./types";
import {
  addEmergencyContact,
  blockUser,
  deleteEmergencyContact,
  listEmergencyContacts,
  reportUser,
  triggerSos,
  updateEmergencyContact,
} from "./api";

export type UseSafetyState = {
  contacts: EmergencyContact[];
  isLoading: boolean;
  error: string | null;
  loadContacts: () => Promise<void>;
  saveContact: (input: Omit<EmergencyContact, "id" | "userId">) => Promise<void>;
  editContact: (id: string, input: Partial<Omit<EmergencyContact, "id" | "userId">>) => Promise<void>;
  removeContact: (id: string) => Promise<void>;
  sendSos: (bookingId?: string, location?: { latitude?: number; longitude?: number; accuracy?: number }) => Promise<void>;
  block: (targetId: string, reason?: string) => Promise<void>;
  report: (targetId: string, bookingId?: string, reason?: string, priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL") => Promise<void>;
};

export const useSafety = (): UseSafetyState => {
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadContacts = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await listEmergencyContacts();
      setContacts(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to load contacts";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveContact = useCallback(async (input: Omit<EmergencyContact, "id" | "userId">) => {
    setError(null);
    const created = await addEmergencyContact(input);
    setContacts((prev) => [...prev, created]);
  }, []);

  const editContact = useCallback(async (id: string, input: Partial<Omit<EmergencyContact, "id" | "userId">>) => {
    setError(null);
    const updated = await updateEmergencyContact(id, input);
    setContacts((prev) => prev.map((item) => (item.id === id ? updated : item)));
  }, []);

  const removeContact = useCallback(async (id: string) => {
    setError(null);
    await deleteEmergencyContact(id);
    setContacts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const sendSos = useCallback(async (bookingId?: string, location?: { latitude?: number; longitude?: number; accuracy?: number }) => {
    setError(null);
    await triggerSos(bookingId, location?.latitude, location?.longitude, location?.accuracy);
  }, []);

  const block = useCallback(async (targetId: string, reason?: string) => {
    setError(null);
    await blockUser(targetId, reason);
  }, []);

  const report = useCallback(async (targetId: string, bookingId?: string, reason?: string, priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL") => {
    setError(null);
    await reportUser(targetId, bookingId, reason, priority);
  }, []);

  useEffect(() => {
    void loadContacts();
  }, [loadContacts]);

  return useMemo(() => ({
    contacts,
    isLoading,
    error,
    loadContacts,
    saveContact,
    editContact,
    removeContact,
    sendSos,
    block,
    report,
  }), [contacts, isLoading, error, loadContacts, saveContact, editContact, removeContact, sendSos, block, report]);
};
