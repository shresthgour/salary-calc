import { motion } from "framer-motion";

export default function LatestCalculation({ data }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-white border-2 border-indigo-200 rounded-2xl p-6 shadow-sm"
    >
      <h2 className="text-xl font-bold mb-6">
        Latest Calculation
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <Info label="Position" value={data.position} />
        <Info label="Seniority" value={data.seniority} />
        <Info label="Base Salary" value={`$${data.baseSalary}`} />
        <Info
          label="With Benefits"
          value={`$${data.salaryWithBenefits}`}
          highlight
        />
      </div>
    </motion.div>
  );
}

function Info({ label, value, highlight }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="p-4 rounded-xl bg-slate-50"
    >
      <p className="text-xs uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p
        className={`mt-1 text-lg font-bold ${highlight ? "text-indigo-600" : ""
          }`}
      >
        {value}
      </p>
    </motion.div>
  );
}
