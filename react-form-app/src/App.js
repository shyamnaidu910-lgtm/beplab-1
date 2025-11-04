import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    universityMail: "",
    studentCode: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    console.log("Form submitted:", formData);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      universityMail: "",
      studentCode: "",
      message: "",
    });
    setSubmitted(false);
  };

  return (
    <div className="app-container">
      {!submitted ? (
        <form className="form-card" onSubmit={handleSubmit}>
          <h1>Student Contact Form</h1>

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Personal Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>University Email</label>
          <input
            type="email"
            name="universityMail"
            value={formData.universityMail}
            onChange={handleChange}
            placeholder="example@university.edu"
            required
          />

          <label>Student Code</label>
          <input
            type="text"
            name="studentCode"
            value={formData.studentCode}
            onChange={handleChange}
            placeholder="e.g. 23CSE045"
            required
          />

          <label>Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit">Submit</button>
        </form>
      ) : (
        <div className="thank-you">
          <h2>Thank you, {formData.name}!</h2>
          <p>We’ve received your details:</p>
          <ul style={{ textAlign: "left", listStyleType: "none", padding: 0 }}>
            <li><strong>Personal Email:</strong> {formData.email}</li>
            <li><strong>University Mail:</strong> {formData.universityMail}</li>
            <li><strong>Student Code:</strong> {formData.studentCode}</li>
          </ul>
          <p><strong>Your message:</strong></p>
          <blockquote>{formData.message}</blockquote>

          <button onClick={handleReset}>Go Back</button>
        </div>
      )}
    </div>
  );
}

export default App;
