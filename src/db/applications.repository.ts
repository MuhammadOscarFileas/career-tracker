import { getDb } from "./database";
import { Application } from "../types/company";

export async function getAllApplications(): Promise<Application[]> {
  const db = await getDb();
  return await db.select(`
    SELECT a.*, c.company_name 
    FROM applications a
    LEFT JOIN companies c ON a.company_id = c.id
    ORDER BY a.created_at DESC
  `);
}

export async function addApplication(app: Omit<Application, "id" | "created_at">): Promise<void> {
  const db = await getDb();
  await db.execute(
    `INSERT INTO applications
    (company_id, position, job_url, salary_min, salary_max, status, applied_date, deadline, notes, contact_person)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      app.company_id,
      app.position,
      app.job_url ?? null,
      app.salary_min ?? null,
      app.salary_max ?? null,
      app.status,
      app.applied_date ?? null,
      app.deadline ?? null,
      app.notes ?? null,
      app.contact_person ?? null,
    ]
  );
}

export async function updateApplicationStatus(id: number, status: string): Promise<void> {
  const db = await getDb();
  await db.execute("UPDATE applications SET status=? WHERE id=?", [status, id]);
}

export async function updateApplication(app: Application): Promise<void> {
  const db = await getDb();
  await db.execute(
    `UPDATE applications SET
    company_id=?, position=?, job_url=?, salary_min=?, salary_max=?,
    status=?, applied_date=?, deadline=?, notes=?, contact_person=?
    WHERE id=?`,
    [
      app.company_id,
      app.position,
      app.job_url ?? null,
      app.salary_min ?? null,
      app.salary_max ?? null,
      app.status,
      app.applied_date ?? null,
      app.deadline ?? null,
      app.notes ?? null,
      app.contact_person ?? null,
      app.id,
    ]
  );
}

export async function deleteApplication(id: number): Promise<void> {
  const db = await getDb();
  await db.execute("DELETE FROM applications WHERE id=?", [id]);
}