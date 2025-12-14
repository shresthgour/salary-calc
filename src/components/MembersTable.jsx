import { motion, AnimatePresence } from "framer-motion";

export default function MembersTable({ members }) {
  if (members.length === 0) return null;

  return (
    <motion.div
      layout
      className="bg-white border rounded-2xl shadow-sm overflow-hidden"
    >
      <div className="p-5 border-b">
        <h2 className="text-xl font-bold">
          Team Members
        </h2>
      </div>

      <table className="w-full text-sm">
        <thead className="bg-slate-100 text-slate-600">
          <tr>
            <th className="p-4 text-left">Position</th>
            <th className="p-4 text-left">Seniority</th>
            <th className="p-4 text-left">Base</th>
            <th className="p-4 text-left">With Benefits</th>
          </tr>
        </thead>

        <AnimatePresence>
          <tbody>
            {members.map((m) => (
              <motion.tr
                key={m.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                whileHover={{ backgroundColor: "#eef2ff" }}
                className="border-t"
              >
                <td className="p-4 font-semibold">{m.position}</td>
                <td className="p-4">
                  <span className="px-2 py-1 rounded-md bg-slate-200 text-xs font-semibold">
                    {m.seniority}
                  </span>
                </td>
                <td className="p-4">${m.baseSalary}</td>
                <td className="p-4 font-bold text-indigo-600">
                  ${m.salaryWithBenefits}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </AnimatePresence>
      </table>
    </motion.div>
  );
}
