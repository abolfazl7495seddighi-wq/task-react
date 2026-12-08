import deleteIcon from "../../assets/icons/delete.svg";
import infoIcon from "../../assets/icons/info.svg";
import styles from "./TransactionTable.module.css";

const formatAmount = (amount) => amount.toLocaleString("fa-IR");

function DeleteButton({ onClick }) {
  return (
    <button className={styles.deleteButton} onClick={onClick} aria-label="حذف تراکنش">
      <img src={deleteIcon} alt="" width="20" height="20" />
    </button>
  );
}

function TransactionTable({ transactions, onDelete }) {
  if (transactions.length === 0) {
    return (
      <div className={styles.empty}>
        <img src={infoIcon} alt="" width="20" height="20" />
        <p>شما هنوز تراکنشی وارد نکرده‌اید</p>
      </div>
    );
  }

  return (
    <>
      <table className={styles.table}>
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
              <td className={`${styles.amount} ${styles.income}`}>
                {t.type === "income" && `+${formatAmount(t.amount)}`}
              </td>
              <td className={`${styles.amount} ${styles.expense}`}>
                {t.type === "expense" && `-${formatAmount(t.amount)}`}
              </td>
              <td>{t.description}</td>
              <td>
                <DeleteButton onClick={() => onDelete(t.id)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className={styles.cards}>
        {transactions.map((t) => (
          <li className={styles.card} key={t.id}>
            <div className={styles.cardRow}>
              <span>{t.date}</span>
              <span className={t.type === "income" ? styles.income : styles.expense}>
                {t.type === "income" ? "+" : "-"}
                {formatAmount(t.amount)} تومان
              </span>
            </div>
            <div className={styles.cardRow}>
              <span>{t.description}</span>
              <DeleteButton onClick={() => onDelete(t.id)} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default TransactionTable;
