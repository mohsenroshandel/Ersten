import { useState } from "react";
import axios from "axios";
import "./Adduser.css";

const initialForm = {
  name: "",
  username: "",
  email: "",
  street: "",
  city: "",
  zipcode: "",
  phone: "",
  website: "",
};

export default function Adduser() {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setIsSaving(true);

    // قالب آبجکت با ساختار کاربران موجود در users.json
    const newUser = {
      name: form.name.trim(),
      username: form.username.trim(),
      email: form.email.trim(),
      address: {
        street: form.street.trim(),
        suite: "",
        city: form.city.trim(),
        zipcode: form.zipcode.trim(),
        geo: { lat: "", lng: "" },
      },
      phone: form.phone.trim(),
      website: form.website.trim(),
      company: { name: "", catchPhrase: "", bs: "" },
    };

    try {
      await axios.post("https://jsonplaceholder.typicode.com/users", newUser);
      setMessage("کاربر جدید با موفقیت اضافه شد.");
      setForm(initialForm);
    } catch (error) {
      setMessage(
        "ثبت اطلاعات انجام نشد. مطمئن شو json-server روی پورت 8000 در حال اجراست.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="add-user-page" dir="rtl">
      <form className="add-user-card" onSubmit={handleSubmit}>
        <h1>افزودن کاربر جدید</h1>
        <p className="add-user-description">
          اطلاعات کاربر را وارد کن تا به فایل کاربران اضافه شود.
        </p>

        <div className="add-user-grid">
          <label>
            نام کامل
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            نام کاربری
            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            ایمیل
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            تلفن
            <input name="phone" value={form.phone} onChange={handleChange} />
          </label>

          <label>
            خیابان
            <input name="street" value={form.street} onChange={handleChange} />
          </label>

          <label>
            شهر
            <input name="city" value={form.city} onChange={handleChange} />
          </label>

          <label>
            کد پستی
            <input
              name="zipcode"
              value={form.zipcode}
              onChange={handleChange}
            />
          </label>

          <label>
            وب‌سایت
            <input
              name="website"
              value={form.website}
              onChange={handleChange}
            />
          </label>
        </div>

        <button type="submit" disabled={isSaving}>
          {isSaving ? "در حال ثبت..." : "ثبت کاربر"}
        </button>

        {message && (
          <p className="add-user-message" role="status">
            {message}
          </p>
        )}
      </form>
    </main>
  );
}
