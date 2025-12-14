import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { salaryTable } from "./data/salaryTable";
import SalaryForm from "./components/SalaryForm";
import LatestCalculation from "./components/LatestCalculation";
import MembersTable from "./components/MembersTable";

export default function App() {
  const [position, setPosition] = useState("Front End");
  const [seniority, setSeniority] = useState("Middle");
  const [latest, setLatest] = useState(null);
  const [members, setMembers] = useState([]);

  const handleAddMember = () => {
    const baseSalary = salaryTable[position][seniority];
    const salaryWithBenefits = +(baseSalary * 1.1).toFixed(2);

    const member = {
      id: crypto.randomUUID(),
      position,
      seniority,
      baseSalary,
      salaryWithBenefits,
    };

    setLatest(member);
    setMembers((prev) => [...prev, member]);
  };

  const handleClear = () => {
    setPosition("Front End");
    setSeniority("Middle");
    setLatest(null);
    setMembers([]);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl space-y-8"
      >
        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <h1 className="text-3xl font-bold tracking-tight">
            Salary Calculator
          </h1>
          <p className="text-slate-500 mt-1">
            Build your team and instantly see compensation impact
          </p>
        </div>

        <SalaryForm
          position={position}
          seniority={seniority}
          onPositionChange={setPosition}
          onSeniorityChange={setSeniority}
          onAdd={handleAddMember}
          onClear={handleClear}
        />

        <AnimatePresence>
          {latest && <LatestCalculation data={latest} />}
        </AnimatePresence>

        <MembersTable members={members} />
      </motion.div>
    </div>
  );
}
