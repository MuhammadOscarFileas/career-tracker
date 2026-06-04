import { useState } from "react";
import { Company } from "../types/company";
import { useCompanies } from "../hooks/useCompanies";
import * as XLSX from "xlsx";
import { open } from "@tauri-apps/plugin-shell";

const INDUSTRIES = ["E-Commerce", "Fintech", "Teknologi", "Perbankan", "Telekomunikasi", "EdTech", "Healthcare", "Logistik", "FMCG", "Konsultan", "Media", "Energi", "Manufaktur", "Retail", "Lainnya"];
const SIZES = ["1-50", "51-200", "201-500", "501-1000", "1001-5000", "5001-10000", "10000+"];
const TYPES = ["Startup", "Startup/Unicorn", "MNC", "BUMN", "Swasta Nasional", "BUMD", "Lainnya"];

const emptyForm = (): Omit<Company, "id"> => ({
  company_name: "",
  industry: "",
  career_url: "",
  search_url_template: "",
  hq_city: "",
  company_size: "",
  type: "",
  notes: "",
  last_checked: "",
  is_active: 1,
});

export default function CompaniesPage() {
  const { companies, loading, add, update, remove, bulkImport } = useCompanies();
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState<Company | null>(null);
  const [form, setForm] = useState(emptyForm());

  const filtered = companies.filter((c) =>
    c.company_name.toLowerCase().includes(search.toLowerCase()) ||
    c.industry.toLowerCase().includes(search.toLowerCase()) ||
    c.hq_city.toLowerCase().includes(search.toLowerCase())
  );

  const openModal = (company?: Company) => {
    if (company) {
      setEditTarget(company);
      setForm({ ...company });
    } else {
      setEditTarget(null);
      setForm(emptyForm());
    }
    setShowModal(true);
  };

  const handleSubmit = async () => {
    if (!form.company_name) return;
    if (editTarget?.id) {
      await update({ ...form, id: editTarget.id });
    } else {
      await add(form);
    }
    setShowModal(false);
  };

  const handleImportExcel = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const buffer = await file.arrayBuffer();
    const wb = XLSX.read(buffer);
    const ws = wb.Sheets[wb.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(ws) as any[];
    const mapped: Omit<Company, "id">[] = rows.map((r) => ({
      company_name: r["Nama Perusahaan"] ?? "",
      industry: r["Industri"] ?? "",
      career_url: r["URL Karir"] ?? "",
      search_url_template: r["Search URL Template"] ?? "",
      hq_city: r["Kota HQ"] ?? "",
      company_size: r["Ukuran Perusahaan"] ?? "",
      type: r["Tipe Perusahaan"] ?? "",
      notes: r["Catatan"] ?? "",
      last_checked: r["Terakhir Dicek"] ?? "",
      is_active: r["Aktif? (TRUE/FALSE)"] === true || r["Aktif? (TRUE/FALSE)"] === "TRUE" ? 1 : 0,
    }));
    await bulkImport(mapped);
    e.target.value = "";
  };

  const handleOpenCareer = async (url: string) => {
    if (url) await open(url);
  };

  if (loading) return <div className="p-8 text-gray-500">Loading...</div>;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Perusahaan</h1>
        <div className="flex gap-2">
          <label className="cursor-pointer bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
            Import Excel
            <input type="file" accept=".xlsx" className="hidden" onChange={handleImportExcel} />
          </label>
          <button
            onClick={() => openModal()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
          >
            + Tambah
          </button>
        </div>
      </div>

      <input
        type="text"
        placeholder="Cari perusahaan, industri, kota..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3 text-left">Perusahaan</th>
              <th className="px-4 py-3 text-left">Industri</th>
              <th className="px-4 py-3 text-left">Kota</th>
              <th className="px-4 py-3 text-left">Tipe</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-800">{c.company_name}</td>
                <td className="px-4 py-3 text-gray-600">{c.industry}</td>
                <td className="px-4 py-3 text-gray-600">{c.hq_city}</td>
                <td className="px-4 py-3 text-gray-600">{c.type}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${c.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    {c.is_active ? "Aktif" : "Nonaktif"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleOpenCareer(c.career_url)}
                      className="text-blue-600 hover:underline text-xs"
                    >
                      Buka
                    </button>
                    <button
                      onClick={() => openModal(c)}
                      className="text-yellow-600 hover:underline text-xs"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => c.id && remove(c.id)}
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
          <div className="text-center py-12 text-gray-400">Belum ada data perusahaan.</div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg font-bold mb-4">{editTarget ? "Edit Perusahaan" : "Tambah Perusahaan"}</h2>
            <div className="space-y-3">
              {[
                { label: "Nama Perusahaan *", key: "company_name", type: "text" },
                { label: "URL Karir", key: "career_url", type: "text" },
                { label: "Search URL Template", key: "search_url_template", type: "text" },
                { label: "Kota HQ", key: "hq_city", type: "text" },
                { label: "Catatan", key: "notes", type: "text" },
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
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Industri</label>
                <select value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option value="">Pilih industri</option>
                  {INDUSTRIES.map((i) => <option key={i}>{i}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Ukuran Perusahaan</label>
                <select value={form.company_size} onChange={(e) => setForm({ ...form, company_size: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option value="">Pilih ukuran</option>
                  {SIZES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Tipe Perusahaan</label>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option value="">Pilih tipe</option>
                  {TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={form.is_active === 1} onChange={(e) => setForm({ ...form, is_active: e.target.checked ? 1 : 0 })} id="is_active" />
                <label htmlFor="is_active" className="text-sm text-gray-600">Aktif</label>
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