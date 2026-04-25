// src/data/trains.js
export const trains = [
  {
    id: 1,
    number: "701К",
    route: {
      from: "Київ",
      to: "Львів"
    },
    departureDateTime: "2026-05-10T08:30:00",
    duration: "5год 20хв",
    wagons: [
      { id: 1, name: "Вагон №1 (купе)", seats: 36 },
      { id: 2, name: "Вагон №2 (купе)", seats: 36 },
      { id: 3, name: "Вагон №3 (плацкарт)", seats: 54 },
      { id: 4, name: "Вагон №4 (плацкарт)", seats: 54 },
      { id: 5, name: "Вагон №5 (люкс)", seats: 18 }
    ]
  },
  {
    id: 2,
    number: "112Л",
    route: {
      from: "Харків",
      to: "Одеса"
    },
    departureDateTime: "2026-05-10T15:45:00",
    duration: "9год 15хв",
    wagons: [
      { id: 1, name: "Вагон №1 (купе)", seats: 36 },
      { id: 2, name: "Вагон №2 (купе)", seats: 36 },
      { id: 3, name: "Вагон №3 (плацкарт)", seats: 54 },
      { id: 4, name: "Вагон №4 (плацкарт)", seats: 54 }
    ]
  },
  {
    id: 3,
    number: "045К",
    route: {
      from: "Київ",
      to: "Харків"
    },
    departureDateTime: "2026-05-11T06:15:00",
    duration: "4год 30хв",
    wagons: [
      { id: 1, name: "Вагон №1 (купе)", seats: 36 },
      { id: 2, name: "Вагон №2 (купе)", seats: 36 },
      { id: 3, name: "Вагон №3 (люкс)", seats: 18 }
    ]
  },
  {
    id: 4,
    number: "801Д",
    route: {
      from: "Львів",
      to: "Ужгород"
    },
    departureDateTime: "2026-05-11T10:20:00",
    duration: "3год 50хв",
    wagons: [
      { id: 1, name: "Вагон №1 (плацкарт)", seats: 54 },
      { id: 2, name: "Вагон №2 (плацкарт)", seats: 54 },
      { id: 3, name: "Вагон №3 (плацкарт)", seats: 54 }
    ]
  }
];