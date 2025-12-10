import { useState } from "react";
import emailjs from "@emailjs/browser";

const Contacts = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState(null); // "loading" | "success" | "error" | null

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
      date: new Date().toLocaleString(),
    };

    emailjs
      .send(
        "service_t8heke5", 
        "template_n4hb16a",   
        templateParams,
        "_hoZPMvmSkGhHLtPO"     
      )
      .then(() => {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      })
      .catch((error) => {
        console.error(error);
        setStatus("error");
      });
  };

  return (
    <div className="min-vh-100 py-5 contact-page">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="contact-card shadow-lg">
              <h1 className="contact-title mb-3 text-center">Kontakt</h1>
              <p className="contact-subtitle text-center mb-4">
                Schreib uns eine Nachricht – wir melden uns so schnell wie möglich.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="form-control contact-input"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    E-Mail
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-control contact-input"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="subject" className="form-label">
                    Betreff
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    className="form-control contact-input"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="message" className="form-label">
                    Nachricht
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    className="form-control contact-textarea"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-contact w-100"
                  disabled={status === "loading"}
                >
                  {status === "loading" ? "Wird gesendet..." : "Nachricht senden"}
                </button>
              </form>

              {status === "success" && (
                <div className="alert contact-alert mt-3" role="alert">
                  Danke! Deine Nachricht wurde gesendet.
                </div>
              )}

              {status === "error" && (
                <div className="alert contact-alert-error mt-3" role="alert">
                  Ups, da ist etwas schiefgelaufen. Bitte versuch es später erneut.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
