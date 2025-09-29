// src/pages/AdminRegistrations.jsx
import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { Search } from "lucide-react";

export default function AdminRegistrations() {
  const [registrations, setRegistrations] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit] = useState(50); // matches your API response
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const adminKeyRef = useRef(""); // store admin key securely

  // 🔑 Prompt admin key once
  useEffect(() => {
    const key = prompt("Enter Admin Key:");
    if (!key) {
      alert("❌ Admin key is required. Redirecting...");
      window.location.href = "/";
    } else {
      adminKeyRef.current = key;
      fetchRegistrations(search, page, key);
    }
  }, []);

  const fetchRegistrations = async (searchQuery = "", pageNumber = 1, key) => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(
        `https://kushal-backend-y-production.up.railway.app//api/v1/admin/registrations/?search=${searchQuery}&page=${pageNumber}&limit=${limit}`,
        { headers: { "x-admin-key": key } }
      );
      console.log("yahin hu")
      if (res.data.success) {
        setRegistrations(res.data.data || []);
        console.log("yahan hu")
        setTotalPages(res.data.totalPages || 1);
        console.log("1")
      } else {
        setError(res.data.message || "Failed to fetch data");
        setRegistrations([]);
      }
    } catch (err) {
      console.error("❌ Fetch error:", err.response || err);
      setError("Unauthorized or Server Error");
      setRegistrations([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchRegistrations(search, 1, adminKeyRef.current);
  };

  // Fetch on page change
  useEffect(() => {
    if (adminKeyRef.current) {
      fetchRegistrations(search, page, adminKeyRef.current);
    }
  }, [page]);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-7xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          📋 Admin - Registrations
        </h1>

        {/* 🔎 Search Bar */}
        <form
          onSubmit={handleSearch}
          className="flex items-center gap-2 mb-6 bg-gray-50 p-2 rounded-lg"
        >
          <Search className="text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, WhatsApp..."
            className="flex-1 bg-transparent outline-none p-2"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Search
          </button>
        </form>

        {/* ⚡ Loading / Error */}
        {loading && <p className="text-blue-600">Loading...</p>}
        {error && <p className="text-red-600">{error}</p>}

        {/* 📌 Registrations Table */}
        {!loading && registrations.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-200 text-left">
                  <th className="p-3 border">#</th>
                  <th className="p-3 border">Name</th>
                  <th className="p-3 border">Father</th>
                  <th className="p-3 border">Email</th>
                  <th className="p-3 border">WhatsApp</th>
                  <th className="p-3 border">Alternate Phone</th>
                  <th className="p-3 border">College</th>
                  <th className="p-3 border">State</th>
                  <th className="p-3 border">Registered At</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map((reg, idx) => (
                  <tr
                    key={reg._id}
                    className="hover:bg-gray-50 transition text-gray-700"
                  >
                    <td className="p-3 border">{(page - 1) * limit + idx + 1}</td>
                    <td className="p-3 border">{reg.name}</td>
                    <td className="p-3 border">{reg.fatherName}</td>
                    <td className="p-3 border">{reg.email}</td>
                    <td className="p-3 border">{reg.whatsapp}</td>
                    <td className="p-3 border">{reg.alternatePhone || "-"}</td>
                    <td className="p-3 border">{reg.college}</td>
                    <td className="p-3 border">{reg.state}</td>
                    <td className="p-3 border">
                      {new Date(reg.registeredAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && registrations.length === 0 && (
          <p className="text-center text-gray-500 mt-4">No registrations found.</p>
        )}

        {/* ⏩ Pagination */}
        <div className="flex justify-between items-center mt-6">
          <button
            disabled={page <= 1}
            onClick={() => setPage((prev) => prev - 1)}
            className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-300"
          >
            Prev
          </button>
          <span className="text-gray-700">
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage((prev) => prev + 1)}
            className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-300"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
