import { useState } from "react";
import { useApplications } from "../hooks/useApplications";
import { useCompanies } from "../hooks/useCompanies";
import { Application, APPLICATION_STATUSES, ApplicationStatus } from "../types/company";
import { open } from "@tauri-apps/plugin-shell";

const STATUS_COLORS: Record<ApplicationStatus, string> = {
  Wishlist: "bg-gray-100 text-gray-700",
  Applied: "bg-blue-100 text-blue-700",
  Interview: "bg-yellow-100 text-yellow-700",
  Offer: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
};

const emptyForm = (): Omit<Application, "id" | "created_at"> => ({
  company_id: 0,
  position: "",
  job_url: "",
  salary_min: undefined,
  salary_max: undefined,
  status: "Wishlist",
  applied_date: "",
  deadline: "",
  notes: "",
  contact_person: "",
});

export default function ApplicationsPage() {
  const { applications, loading, add, update, remove, updateStatus } = useApplications();
  const { companies } = useCompanies();
  const [filterStatus, setFilterStatus] = useState<string>("Semua");
  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState<Application | null>(null);
  const [form, setForm] = useState(emptyForm());

  const filtered = applications.filter((a) =>
    filterStatus === "Semua" ? true : a.status === filterStatus
  );

  const openModal = (app?: Application) => {
    if (app) {
      setEditTarget(app);
      setForm({ ...app });
    } else {
      setEditTarget(null);
      setForm(emptyForm());
    }
    setShowModal(true);
  };

  const handleSubmit = async () => {
    if (!form.position || !form.company_id) return;
    if (editTarget?.id) {
      await update({ ...form, id: editTarget.id });
    } else {
      await add(form);
    }
    setShowModal(false);
  };

  const formatSalary = (min?: number, max?: number) => {
    if (!min && !max) return "-";
    const fmt = (n: number) => `Rp ${(n / 1_000_000).toFixed(1)}jt`;
    if (min && max) return `${fmt(min)} – ${fmt(max)}`;
    if (min) return `${fmt(min)}+`;
    return `s/d ${fmt(max!)}`;
  };

  if (loading) return <div className="p-8 text-gray-500">Loading...</div>;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Lamaran</h1>
        <button
          onClick={() => openModal()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
        >
          + Tambah Lamaran
        </button>
      </div>

      {/* Filter Status */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {["Semua", ...APPLICATION_STATUSES].map((s) => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
              filterStatus === s
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-600 border-gray-300 hover:border-blue-400"
            }`}
          >
            {s} {s !== "Semua" && `(${applications.filter((a) => a.status === s).length})`}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3 text-left">Posisi</th>
              <th className="px-4 py-3 text-left">Perusahaan</th>
              <th className="px-4 py-3 text-left">Gaji</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Deadline</th>
              <th className="px-4 py-3 text-left">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((a) => (
              <tr key={a.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-800">{a.position}</td>
                <td className="px-4 py-3 text-gray-600">{(a as any).company_name ?? "-"}</td>
                <td className="px-4 py-3 text-gray-600">{formatSalary(a.salary_min, a.salary_max)}</td>
                <td className="px-4 py-3">
                  <select
                    value={a.status}
                    onChange={(e) => a.id && updateStatus(a.id, e.target.value)}
                    className={`px-2 py-1 rounded-full text-xs font-medium border-0 cursor-pointer ${STATUS_COLORS[a.status as ApplicationStatus]}`}
                  >
                    {APPLICATION_STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {a.deadline ? (
                    <span className={new Date(a.deadline) < new Date() ? "text-red-600 font-medium" : ""}>
                      {a.deadline}
                    </span>
                  ) : "-"}
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    {a.job_url && (
                      <button
                        onClick={() => open(a.job_url!)}
                        className="text-blue-600 hover:underline text-xs"
                      >
                        Buka
                      </button>
                    )}
                    <button
                      onClick={() => openModal(a)}
                      className="text-yellow-600 hover:underline text-xs"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => a.id && remove(a.id)}
                      className="text-red-600 hover:underline text-xs"
                    >
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400">Belum ada lamaran.</div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg font-bold mb-4">{editTarget ? "Edit Lamaran" : "Tambah Lamaran"}</h2>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Perusahaan *</label>
                <select
                  value={form.company_id}
                  onChange={(e) => setForm({ ...form, company_id: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value={0}>Pilih perusahaan</option>
                  {companies.map((c) => (
                    <option key={c.id} value={c.id}>{c.company_name}</option>
                  ))}
                </select>
              </div>
              {[
                { label: "Posisi *", key: "position", type: "text" },
                { label: "URL Lowongan", key: "job_url", type: "text" },
                { label: "Contact Person", key: "contact_person", type: "text" },
                { label: "Tanggal Melamar", key: "applied_date", type: "date" },
                { label: "Deadline", key: "deadline", type: "date" },
              ].map(({ label, key, type }) => (
                <div key={key}>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">{label}</label>
                  <input
                    type={type}
                    value={(form as any)[key] ?? ""}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              ))}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Gaji Min (Rp)</label>
                  <input
                    type="number"
                    value={form.salary_min ?? ""}
                    onChange={(e) => setForm({ ...form, salary_min: e.target.value ? Number(e.target.value) : undefined })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    placeholder="5000000"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Gaji Max (Rp)</label>
                  <input
                    type="number"
                    value={form.salary_max ?? ""}
                    onChange={(e) => setForm({ ...form, salary_max: e.target.value ? Number(e.target.value) : undefined })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    placeholder="8000000"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  {APPLICATION_STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Catatan</label>
                <textarea
                  value={form.notes ?? ""}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Batal</button>
              <button onClick={handleSubmit} className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">Simpan</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}