import TrainCard from "./TrainCard";
import styles from "./TrainList.module.css";

export default function TrainList({ trains }) {
  if (trains.length === 0) {
    return <p className={styles.noResults}>На жаль, потягів не знайдено</p>;
  }

  return (
    <div className={styles.grid}>
      {trains.map((train) => (
        <TrainCard key={train.id} train={train} />
      ))}
    </div>
  );
}