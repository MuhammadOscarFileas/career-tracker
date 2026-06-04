import { useState, useEffect, useCallback } from "react";
import { Application } from "../types/company";
import {
  getAllApplications,
  addApplication,
  updateApplication,
  updateApplicationStatus,
  deleteApplication,
} from "../db/applications.repository";

export function useApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchApplications = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getAllApplications();
      setApplications(data);
    } catch (err) {
      setError(String(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  const add = async (app: Omit<Application, "id" | "created_at">) => {
    await addApplication(app);
    await fetchApplications();
  };

  const update = async (app: Application) => {
    await updateApplication(app);
    await fetchApplications();
  };

  const updateStatus = async (id: number, status: string) => {
    await updateApplicationStatus(id, status);
    await fetchApplications();
  };

  const remove = async (id: number) => {
    await deleteApplication(id);
    await fetchApplications();
  };

  return { applications, loading, error, add, update, updateStatus, remove, refetch: fetchApplications };
}