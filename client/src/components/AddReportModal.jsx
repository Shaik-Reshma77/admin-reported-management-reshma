import { useState } from "react";

export default function AddReportModal({ onClose, onSave, existingReports }) {
  const [form, setForm] = useState({
    title: "",
    reporter: "",
    reported_user: "",
    priority: "LOW",
    status: "PENDING",
    category: "",
    content: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    // ❌ duplicate check
    const exists = existingReports.some(
      (r) =>
        r.title.toLowerCase() === form.title.toLowerCase() &&
        r.reported_user.toLowerCase() === form.reported_user.toLowerCase()
    );

    if (exists) {
      alert("⚠️ Duplicate report already exists!");
      return;
    }

    // ❌ empty validation
    if (!form.title || !form.reporter || !form.reported_user) {
      alert("⚠️ Please fill all required fields!");
      return;
    }

    onSave(form);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-2xl w-[400px]">

        <div className="flex justify-between mb-4">
          <h2 className="text-lg font-semibold">Add Report</h2>
          <button onClick={onClose}>✕</button>
        </div>

        <div className="flex flex-col gap-3">

          <input name="title" placeholder="Title" onChange={handleChange} className="border p-2 rounded" />
          <input name="reporter" placeholder="Reporter" onChange={handleChange} className="border p-2 rounded" />
          <input name="reported_user" placeholder="Reported User" onChange={handleChange} className="border p-2 rounded" />

          <select name="priority" onChange={handleChange} className="border p-2 rounded">
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
          </select>

          <select name="status" onChange={handleChange} className="border p-2 rounded">
            <option value="PENDING">PENDING</option>
            <option value="REVIEWING">REVIEWING</option>
            <option value="RESOLVED">RESOLVED</option>
          </select>

          <input name="category" placeholder="Category" onChange={handleChange} className="border p-2 rounded" />

          <textarea name="content" placeholder="Content" onChange={handleChange} className="border p-2 rounded" />

          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white py-2 rounded"
          >
            Save Report
          </button>
        </div>
      </div>
    </div>
  );
}