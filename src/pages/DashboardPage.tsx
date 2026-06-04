import { useState } from "react";
import { useCompanies } from "../hooks/useCompanies";
import { useApplications } from "../hooks/useApplications";
import { open } from "@tauri-apps/plugin-shell";

export default function DashboardPage() {
  const { companies } = useCompanies();
  const { applications } = useApplications();
  const [keyword, setKeyword] = useState("");

  const stats = {
    total: companies.length,
    active: companies.filter((c) => c.is_active).length,
    totalApps: applications.length,
    applied: applications.filter((a) => a.status === "Applied").length,
    interview: applications.filter((a) => a.status === "Interview").length,
    offer: applications.filter((a) => a.status === "Offer").length,
  };

  const handleSearch = async (company: typeof companies[0]) => {
    let url = "";
    if (company.search_url_template && keyword) {
      url = company.search_url_template.replace("{keyword}", encodeURIComponent(keyword));
    } else if (company.career_url && keyword) {
      url = `https://www.google.com/search?q=${encodeURIComponent(keyword)}+site:${new URL(company.career_url).hostname}`;
    } else if (company.career_url) {
      url = company.career_url;
    }
    if (url) await open(url);
  };

  const filtered = companies.filter(
    (c) =>
      c.is_active &&
      (c.company_name.toLowerCase().includes(keyword.toLowerCase()) ||
        c.industry.toLowerCase().includes(keyword.toLowerCase()))
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {[
          { label: "Total Perusahaan", value: stats.total, color: "bg-blue-50 text-blue-700" },
          { label: "Perusahaan Aktif", value: stats.active, color: "bg-green-50 text-green-700" },
          { label: "Total Lamaran", value: stats.totalApps, color: "bg-purple-50 text-purple-700" },
          { label: "Applied", value: stats.applied, color: "bg-yellow-50 text-yellow-700" },
          { label: "Interview", value: stats.interview, color: "bg-orange-50 text-orange-700" },
          { label: "Offer", value: stats.offer, color: "bg-emerald-50 text-emerald-700" },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl p-4 ${s.color}`}>
            <div className="text-3xl font-bold">{s.value}</div>
            <div className="text-sm mt-1 opacity-80">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="mb-4">
        <label className="text-sm font-medium text-gray-600 mb-2 block">
          Cari Lowongan di Website Perusahaan
        </label>
        <input
          type="text"
          placeholder="Contoh: Backend Engineer, Product Manager..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {keyword && (
          <p className="text-xs text-gray-400 mt-1">
            Klik "Cari" di baris perusahaan untuk buka di browser.
          </p>
        )}
      </div>

      {/* Company List */}
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3 text-left">Perusahaan</th>
              <th className="px-4 py-3 text-left">Industri</th>
              <th className="px-4 py-3 text-left">Kota</th>
              <th className="px-4 py-3 text-left">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-800">{c.company_name}</td>
                <td className="px-4 py-3 text-gray-600">{c.industry}</td>
                <td className="px-4 py-3 text-gray-600">{c.hq_city}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleSearch(c)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs"
                    >
                      {keyword ? "Cari" : "Buka"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            {companies.length === 0 ? "Belum ada perusahaan. Tambah di halaman Perusahaan." : "Tidak ada hasil."}
          </div>
        )}
      </div>
    </div>
  );
}