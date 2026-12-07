import "../App.css";

export default function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Your message has been submitted!");
  };

  return (
    <div className="page-container">
      <h1>Contact Us</h1>

  <form className="contact-form" onSubmit={handleSubmit}>
  <label htmlFor="name">Name:</label>
  <input type="text" id="name" name="name" required />

  <label htmlFor="email">Email:</label>
  <input type="email" id="email" name="email" required />

  <label htmlFor="message">Message:</label>
  <textarea id="message" name="message" rows="5" required></textarea>

  <button type="submit">Submit</button>
  </form>
    </div>
  );
}
