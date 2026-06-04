import { useState, useEffect, useCallback } from "react";
import { Company } from "../types/company";
import {
  getAllCompanies,
  addCompany,
  updateCompany,
  deleteCompany,
  bulkInsertCompanies,
} from "../db/companies.repository";

export function useCompanies() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCompanies = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getAllCompanies();
      setCompanies(data);
    } catch (err) {
      setError(String(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCompanies();
  }, [fetchCompanies]);

  const add = async (company: Omit<Company, "id">) => {
    await addCompany(company);
    await fetchCompanies();
  };

  const update = async (company: Company) => {
    await updateCompany(company);
    await fetchCompanies();
  };

  const remove = async (id: number) => {
    await deleteCompany(id);
    await fetchCompanies();
  };

  const bulkImport = async (companies: Omit<Company, "id">[]) => {
    await bulkInsertCompanies(companies);
    await fetchCompanies();
  };

  return { companies, loading, error, add, update, remove, bulkImport, refetch: fetchCompanies };
}