import { motion } from "framer-motion";

export default function SalaryForm({
  position,
  seniority,
  onPositionChange,
  onSeniorityChange,
  onAdd,
  onClear,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white border rounded-2xl p-6 shadow-sm"
    >
      <h2 className="text-xl font-bold mb-6">
        Add Team Member
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SelectBlock
          label="Position"
          value={position}
          onChange={onPositionChange}
          options={["Front End", "Back End", "Full Stack"]}
        />

        <SelectBlock
          label="Seniority"
          value={seniority}
          onChange={onSeniorityChange}
          options={["Middle", "Senior", "Principal"]}
        />
      </div>

      <div className="flex gap-4 mt-8">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onAdd}
          className="bg-indigo-600 text-white px-7 py-2.5 rounded-lg font-semibold"
        >
          Add Member
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClear}
          className="border border-slate-300 px-7 py-2.5 rounded-lg font-semibold"
        >
          Clear All
        </motion.button>
      </div>
    </motion.div>
  );
}

/* ✅ MUST start with capital letter */
function SelectBlock({ label, value, onChange, options }) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-600">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-lg border-slate-300 px-3 py-2
                   focus:ring-2 focus:ring-indigo-500
                   hover:border-indigo-400 transition"
      >
        {options.map((opt) => (
          <option key={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}
