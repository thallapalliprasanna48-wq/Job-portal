import { useState } from "react";
import "./ApplyForm.css";

function ApplyForm({ jobTitle, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(`Application for ${jobTitle} submitted successfully!`);

    setName("");
    setEmail("");
    setPhone("");

    onClose();
  };

  return (
    <div className="form-overlay">
      <div className="form-box">
        <h2>Apply for {jobTitle}</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <input
            type="file"
          />

          <div className="buttons">
            <button type="submit">Submit</button>

            <button
              type="button"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ApplyForm;