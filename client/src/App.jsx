import { useEffect, useState } from "react";
import {
  fetchReports,
  deleteReport,
  createReport,
  updateReport,
} from "./api";

import Dashboard from "./components/Dashboard";
import ReportList from "./components/ReportList";
import ReportDetails from "./components/ReportDetails";
import Filters from "./components/Filters";
import AddReportModal from "./components/AddReportModal";

export default function App() {
  const [reports, setReports] = useState([]);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetchReports();
        setReports(res.data || []);
      } catch (err) {
        console.error(err);
      }
    };

    loadData();
  }, []);

  const reload = async () => {
    const res = await fetchReports();
    setReports(res.data || []);
  };

  // ➕ open modal
  const handleAdd = () => {
    setShowModal(true);
  };

  // 💾 save report
  const handleSave = async (data) => {
    await createReport(data);
    setShowModal(false);
    reload();
  };

  const handleDelete = async (id) => {
    await deleteReport(id);
    setSelected(null);
    reload();
  };

  const handleUpdateStatus = async (id, status) => {
    await updateReport(id, { status });
    setSelected(null);
    reload();
  };

  const filteredReports = reports.filter((r) => {
    return (
      `${r.title} ${r.reported_user}`
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (status ? r.status === status : true) &&
      (priority ? r.priority === priority : true)
    );
  });

  const stats = [
    { title: "Pending", value: reports.filter(r => r.status === "PENDING").length },
    { title: "Reviewing", value: reports.filter(r => r.status === "REVIEWING").length },
    { title: "Resolved", value: reports.filter(r => r.status === "RESOLVED").length },
    { title: "Critical", value: reports.filter(r => r.priority === "HIGH").length },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-6xl px-6 py-8">

        {/* HEADER */}
        <div className="flex justify-between mb-8">
          <h1 className="text-3xl font-bold">Reports Management</h1>
          <button
            onClick={handleAdd}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            + Add Report
          </button>
        </div>

        <Dashboard stats={stats} />

        <Filters
          setSearch={setSearch}
          setStatus={setStatus}
          setPriority={setPriority}
        />

        <ReportList reports={filteredReports} onSelect={setSelected} />

        <ReportDetails
          report={selected}
          onClose={() => setSelected(null)}
          onDelete={handleDelete}
          onUpdateStatus={handleUpdateStatus}
        />

        {/* ✅ MODAL */}
        {showModal && (
          <AddReportModal
            onClose={() => setShowModal(false)}
            onSave={handleSave}
            existingReports={reports}
          />
        )}
      </div>
    </div>
  );
}