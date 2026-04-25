// src/components/BookingForm.jsx
import { useState } from "react";
import styles from "./BookingForm.module.css";

export default function BookingForm({ onSubmit }) {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Ім'я є обов'язковим";
    if (!formData.phone.trim()) newErrors.phone = "Телефон є обов'язковим";
    else if (!/^\+?[0-9]{10,13}$/.test(formData.phone.replace(/[-\s]/g, '')))
      newErrors.phone = "Невірний формат телефону (10-13 цифр)";
    if (!formData.email.trim()) newErrors.email = "Email є обов'язковим";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Невірний формат email";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h3 className={styles.title}>Контактні дані</h3>
      <div className={styles.field}>
        <label>Ім'я</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={errors.name ? styles.errorInput : ""}
        />
        {errors.name && <span className={styles.error}>{errors.name}</span>}
      </div>
      <div className={styles.field}>
        <label>Телефон</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+380123456789"
          className={errors.phone ? styles.errorInput : ""}
        />
        {errors.phone && <span className={styles.error}>{errors.phone}</span>}
      </div>
      <div className={styles.field}>
        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={errors.email ? styles.errorInput : ""}
        />
        {errors.email && <span className={styles.error}>{errors.email}</span>}
      </div>
      <button type="submit" className={styles.submitBtn}>Забронювати</button>
    </form>
  );
}