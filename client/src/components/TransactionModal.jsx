// ============================================================
// TransactionModal.jsx — Add / Edit transaction form (Admin)
// ============================================================
import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { useFinance } from "../context/FinanceContext";
import TransactionModal from "./TransactionModal";
const EXPENSE_CATEGORIES = ["Software", "Food", "Rent", "Travel", "Marketing", "Utilities", "Education", "Other"];

const empty = {
  description: "",
  amount: "",
  date: new Date().toISOString().slice(0, 10),
  type: "expense",
  category: "Software",
};

export default function TransactionModal({ existing, onClose }) {
  const { dispatch } = useFinance();
  const [form, setForm] = useState(existing || empty);
  const [errors, setErrors] = useState({});

  // Sync category when type flips to income
  useEffect(() => {
    if (form.type === "income") setForm((f) => ({ ...f, category: "Income" }));
    else setForm((f) => ({ ...f, category: f.category === "Income" ? "Software" : f.category }));
  }, [form.type]);

  function validate() {
    const e = {};
    if (!form.description.trim()) e.description = "Description is required";
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0)
      e.amount = "Enter a valid positive amount";
    if (!form.date) e.date = "Date is required";
    return e;
  }

  function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }

    if (existing) {
      dispatch({ type: "EDIT_TRANSACTION", payload: form });
    } else {
      dispatch({ type: "ADD_TRANSACTION", payload: form });
    }
    onClose();
  }

  function field(name) {
    return {
      value: form[name],
      onChange: (ev) => {
        setForm((f) => ({ ...f, [name]: ev.target.value }));
        setErrors((e) => ({ ...e, [name]: undefined }));
      },
    };
  }

  return (
    // Backdrop
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl w-full max-w-md p-6 relative animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">
            {existing ? "Edit Transaction" : "New Transaction"}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form fields */}
        <div className="space-y-4">
          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
              Description
            </label>
            <input
              {...field("description")}
              type="text"
              placeholder="e.g. Salary Deposit"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 px-4 py-2.5 text-sm text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400"
            />
            {errors.description && <p className="text-xs text-rose-500 mt-1">{errors.description}</p>}
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
              Amount (₹)
            </label>
            <input
              {...field("amount")}
              type="number"
              min="1"
              placeholder="e.g. 5000"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 px-4 py-2.5 text-sm text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400"
            />
            {errors.amount && <p className="text-xs text-rose-500 mt-1">{errors.amount}</p>}
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
              Date
            </label>
            <input
              {...field("date")}
              type="date"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 px-4 py-2.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-400"
            />
            {errors.date && <p className="text-xs text-rose-500 mt-1">{errors.date}</p>}
          </div>

          {/* Type */}
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
              Type
            </label>
            <div className="flex gap-3">
              {["income", "expense"].map((t) => (
                <button
                  key={t}
                  onClick={() => setForm((f) => ({ ...f, type: t }))}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium border transition-all ${
                    form.type === t
                      ? t === "income"
                        ? "bg-emerald-500 text-white border-emerald-500"
                        : "bg-rose-500 text-white border-rose-500"
                      : "bg-slate-50 dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Category (hidden for income) */}
          {form.type === "expense" && (
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
                Category
              </label>
              <select
                {...field("category")}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 px-4 py-2.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-400"
              >
                {EXPENSE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition-colors"
          >
            {existing ? "Save Changes" : "Add Transaction"}
          </button>
        </div>
      </div>
    </div>
  );
}