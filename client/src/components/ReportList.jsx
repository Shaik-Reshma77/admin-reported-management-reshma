import { motion } from "framer-motion";

export default function ReportList({ reports, onSelect }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 text-xs uppercase">
          <tr>
            <th className="p-4">ID</th>
            <th className="p-4">Title</th>
            <th className="p-4">User</th>
            <th className="p-4">Priority</th>
            <th className="p-4">Status</th>
            <th className="p-4">Action</th>
          </tr>
        </thead>

        <tbody>
          {reports.map((r, i) => (
            <motion.tr
              key={r.id}
              whileHover={{ scale: 1.01 }}
              className="border-t hover:bg-gray-50"
            >
              <td className="p-4 text-gray-400">
                RPT-{String(i + 1).padStart(3, "0")}
              </td>

              <td className="p-4 font-medium">{r.title}</td>
              <td className="p-4">{r.reported_user}</td>

              <td className="p-4">
                <span className="px-2 py-1 rounded-full text-xs bg-yellow-100">
                  {r.priority}
                </span>
              </td>

              <td className="p-4">
                <span className="px-2 py-1 rounded-full text-xs bg-green-100">
                  {r.status}
                </span>
              </td>

              <td className="p-4">
                <button
                  onClick={() => onSelect(r)}
                  className="bg-indigo-500 text-white px-4 py-1 rounded-lg text-xs"
                >
                  Review
                </button>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}