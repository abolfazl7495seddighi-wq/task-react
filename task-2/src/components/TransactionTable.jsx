const formatAmount = (n) => n.toLocaleString("fa-IR");

function TrashButton({ onClick }) {
  return (
    <button className="btn-trash" onClick={onClick} aria-label="حذف">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path
          d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12M9 7V4h6v3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

function TransactionTable({ transactions, onDelete }) {
  if (transactions.length === 0) {
    return (
      <div className="empty">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v6M12 16.5v.5" strokeLinecap="round" />
        </svg>
        <p>شما هنوز تراکنشی وارد نکرده‌اید</p>
      </div>
    );
  }

  return (
    <>
      
      <table className="table">
        <thead>
          <tr>
            <th>تاریخ</th>
            <th>درآمد (تومان)</th>
            <th>هزینه (تومان)</th>
            <th>شرح</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id}>
              <td>{t.date}</td>
              <td className="income">{t.type === "income" && `+${formatAmount(t.amount)}`}</td>
              <td className="expense">{t.type === "expense" && `-${formatAmount(t.amount)}`}</td>
              <td>{t.description}</td>
              <td>
                <TrashButton onClick={() => onDelete(t.id)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="cards">
        {transactions.map((t) => (
          <li className="card" key={t.id}>
            <div className="card-top">
              <span>{t.date}</span>
              <span className={t.type}>
                {t.type === "income" ? "+" : "-"}
                {formatAmount(t.amount)} تومان
              </span>
            </div>
            <div className="card-bottom">
              <span>{t.description}</span>
              <TrashButton onClick={() => onDelete(t.id)} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default TransactionTable;
