import { getDb } from "./database";
import { Company } from "../types/company";

export async function getAllCompanies(): Promise<Company[]> {
  const db = await getDb();
  return await db.select("SELECT * FROM companies ORDER BY company_name ASC");
}

export async function addCompany(company: Omit<Company, "id">): Promise<void> {
  const db = await getDb();
  await db.execute(
    `INSERT INTO companies 
    (company_name, industry, career_url, search_url_template, hq_city, company_size, type, notes, last_checked, is_active)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      company.company_name,
      company.industry,
      company.career_url,
      company.search_url_template ?? null,
      company.hq_city,
      company.company_size,
      company.type,
      company.notes ?? null,
      company.last_checked ?? null,
      company.is_active,
    ]
  );
}

export async function updateCompany(company: Company): Promise<void> {
  const db = await getDb();
  await db.execute(
    `UPDATE companies SET
    company_name=?, industry=?, career_url=?, search_url_template=?,
    hq_city=?, company_size=?, type=?, notes=?, last_checked=?, is_active=?
    WHERE id=?`,
    [
      company.company_name,
      company.industry,
      company.career_url,
      company.search_url_template ?? null,
      company.hq_city,
      company.company_size,
      company.type,
      company.notes ?? null,
      company.last_checked ?? null,
      company.is_active,
      company.id,
    ]
  );
}

export async function deleteCompany(id: number): Promise<void> {
  const db = await getDb();
  await db.execute("DELETE FROM companies WHERE id=?", [id]);
}

export async function bulkInsertCompanies(companies: Omit<Company, "id">[]): Promise<void> {
  for (const company of companies) {
    await addCompany(company);
  }
}