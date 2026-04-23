import { useState } from "react";
import { trains } from "../data/trains";
import TrainList from "../components/TrainList";
import styles from "./Home.module.css";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  // Фільтрація: перевіряємо номер потяга або назви міст (звідки/куди)
  const filteredTrains = trains.filter((train) => {
    const searchLower = searchTerm.toLowerCase();
    const matchNumber = train.number.toLowerCase().includes(searchLower);
    const matchFrom = train.route.from.toLowerCase().includes(searchLower);
    const matchTo = train.route.to.toLowerCase().includes(searchLower);
    return matchNumber || matchFrom || matchTo;
  });

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Система продажу квитків</h1>
      <div className={styles.searchWrapper}>
        <input
          type="text"
          placeholder="Шукати за номером потяга або містом (Київ, Львів...)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={styles.searchInput}
        />
      </div>
      <TrainList trains={filteredTrains} />
    </div>
  );
}