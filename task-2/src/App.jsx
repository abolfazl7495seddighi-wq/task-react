import { useState } from "react";
import TransactionTable from "./components/TransactionTable";
import AddTransactionForm from "./components/AddTransactionForm";
import Modal from "./components/Modal";
import "./App.css";

const initialTransactions = [
  {
    id: 1,
    date: "۱۴۰۴/۰۶/۳۱",
    type: "income",
    amount: 3100000,
    description: "قسط آخر پروژه کاریار",
  },
  { id: 2, date: "۱۴۰۴/۰۶/۲۷", type: "expense", amount: 1230000, description: "خرید لباس" },
  { id: 3, date: "۱۴۰۴/۰۶/۲۵", type: "income", amount: 17000, description: "سود سپرده" },
  { id: 4, date: "۱۴۰۴/۰۶/۲۰", type: "expense", amount: 440000, description: "غذا" },
  { id: 5, date: "۱۴۰۴/۰۶/۱۴", type: "expense", amount: 562200, description: "سوپرمارکت" },
  { id: 6, date: "۱۴۰۴/۰۶/۰۶", type: "expense", amount: 136000, description: "پارکینگ" },
];

function App() {
 
  const [transactions, setTransactions] = useState(initialTransactions);
  
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddTransaction = (newTransaction) => {
    setTransactions((prev) => [newTransaction, ...prev]);
    setIsModalOpen(false); 
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <main className="panel">
      <header className="panel-header">
        <h1 className="panel-title">تراکنش‌ها</h1>
        <button className="btn-add" onClick={() => setIsModalOpen(true)}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <rect x="3" y="3" width="18" height="18" rx="4" />
            <path d="M12 8v8M8 12h8" strokeLinecap="round" />
          </svg>
          افزودن تراکنش
        </button>
      </header>

      <TransactionTable transactions={transactions} onDelete={handleDeleteTransaction} />

      {isModalOpen && (
        <Modal title="افزودن تراکنش" onClose={() => setIsModalOpen(false)}>
          <AddTransactionForm
            onSubmit={handleAddTransaction}
            onCancel={() => setIsModalOpen(false)}
          />
        </Modal>
      )}
    </main>
  );
}

export default App;
