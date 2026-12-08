import { useState } from "react";

const toJalali = (isoDate) =>
  new Date(`${isoDate}T12:00:00`).toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

function AddTransactionForm({ onSubmit, onCancel }) {
  const [form, setForm] = useState({
    date: "",
    amount: "",
    type: "income",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 

    if (!form.date || !form.amount || Number(form.amount) <= 0 || !form.description.trim()) {
      return;
    }

    onSubmit({
      id: Date.now(),
      date: toJalali(form.date),
      type: form.type,
      amount: Number(form.amount),
      description: form.description.trim(),
    });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-fields">
        <label className="form-row">
          <span>تاریخ</span>
          <input type="date" name="date" value={form.date} onChange={handleChange} required />
        </label>

        <label className="form-row">
          <span>مبلغ (تومان)</span>
          <input
            type="number"
            name="amount"
            min="1"
            value={form.amount}
            onChange={handleChange}
            required
          />
        </label>

        <div className="form-row">
          <span>نوع تراکنش</span>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="type"
                value="income"
                checked={form.type === "income"}
                onChange={handleChange}
              />
              درآمد
            </label>
            <label>
              <input
                type="radio"
                name="type"
                value="expense"
                checked={form.type === "expense"}
                onChange={handleChange}
              />
              هزینه
            </label>
          </div>
        </div>

        <label className="form-row">
          <span>شرح</span>
          <input
            type="text"
            name="description"
            value={form.description}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <div className="form-actions">
        <button type="button" className="btn-cancel" onClick={onCancel}>
          انصراف
        </button>
        <button type="submit" className="btn-submit">
          ثبت
        </button>
      </div>
    </form>
  );
}

export default AddTransactionForm;
