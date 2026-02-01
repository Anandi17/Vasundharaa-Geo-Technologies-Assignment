import { useState } from "react";

export default function UserForm() {
  const [form, setForm] = useState({ name: "", email: "", id: "", password: "" });
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);
  const [submitted, setSubmitted] = useState(null);

  const validate = () => {
    let e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid Email";
    if (!form.id.trim()) e.id = "Required";
    if (!form.password.trim()) e.password = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(form);
    setForm({ name: "", email: "", id: "", password: "" });
  };

  return (
    <div className="p-4 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-2">User Form</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        {["name", "email", "id"].map(field => (
          <div key={field}>
            <input
              placeholder={field}
              value={form[field]}
              onChange={e => setForm({ ...form, [field]: e.target.value })}
              className="border p-1 w-full"
            />
            <p className="text-red-500 text-sm">{errors[field]}</p>
          </div>
        ))}

        <div>
          <input
            type={show ? "text" : "password"}
            placeholder="password"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            className="border p-1 w-full"
          />
          <button type="button" onClick={() => setShow(!show)} className="text-blue-500 text-sm">
            {show ? "Hide" : "Show"} Password
          </button>
          <p className="text-red-500 text-sm">{errors.password}</p>
        </div>

        <button className="bg-green-500 text-white p-1">Submit</button>
      </form>

      {submitted && (
        <div className="mt-2 border-t pt-2">
          <p><b>Name:</b> {submitted.name}</p>
          <p><b>Email:</b> {submitted.email}</p>
          <p><b>ID:</b> {submitted.id}</p>
        </div>
      )}
    </div>
  );
}
