import styles from "./TrainCard.module.css";

export default function TrainCard({ train }) {
  const departureDate = new Date(train.departureDateTime);
  const formattedDate = departureDate.toLocaleDateString("uk-UA");
  const formattedTime = departureDate.toLocaleTimeString("uk-UA", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={styles.card}>
      <div className={styles.trainNumber}>Потяг №{train.number}</div>
      <div className={styles.route}>
        {train.route.from} → {train.route.to}
      </div>
      <div className={styles.departure}>
        <span>Відправлення:</span> {formattedDate} о {formattedTime}
      </div>
      <div className={styles.duration}>
        <span>Тривалість:</span> {train.duration}
      </div>
    </div>
  );
}