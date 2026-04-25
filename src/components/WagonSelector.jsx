// src/components/WagonSelector.jsx
import styles from "./WagonSelector.module.css";

export default function WagonSelector({ wagons, selectedWagon, onSelectWagon }) {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Вибір вагона</h3>
      <div className={styles.wagonList}>
        {wagons.map((wagon) => (
          <button
            key={wagon.id}
            className={`${styles.wagonButton} ${selectedWagon?.id === wagon.id ? styles.active : ""}`}
            onClick={() => onSelectWagon(wagon)}
          >
            {wagon.name}
          </button>
        ))}
      </div>
    </div>
  );
}