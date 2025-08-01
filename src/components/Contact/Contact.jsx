import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    content: "",
  });

  function handleFormData(event) {
    const { name, value } = event.target;
  }

  return (
    <div className="contact-container" id="contact">
      <h2>
        Get in <span className="highlight-text">Touch</span>
      </h2>
      <p>
        Have a project in mind or just want to say hello? I'd love to hear from
        you
      </p>
      <form>
        <div className="form-input">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleFormData}
            required
            placeholder="Enter your name"
          />
        </div>
        <div className="form-input">
          <label htmlFor="email">Email</label>
          <input
            type="text"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleFormData}
            required
            placeholder="Enter your email"
          />
        </div>
        <div className="form-input">
          <label htmlFor="subject">Subject</label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleFormData}
            required
            placeholder="Enter subject"
          />
        </div>
        <div className="form-input">
          <label htmlFor="content">Content</label>
          <textarea
            type="text"
            id="content"
            name="content"
            value={formData.content}
            onChange={handleFormData}
            required
            placeholder="Enter message"
          ></textarea>
        </div>
        <button type="submit" className="button">
          Submit
        </button>
      </form>
      <div className="contact-info"></div>
    </div>
  );
}
