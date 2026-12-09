import { useState } from "react";
// import "./ContactForm.css";

interface FormData {
  name: string;
  email: string;
}

interface FormErrors {
  name?: string;
  email?: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Du måste ange ditt namn.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Namnet måste innehålla minst 2 tecken.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Du måste ange din e-postadress.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Ange en giltig e-postadress.";
    }

    return newErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      console.log("Formuläret skickat:", formData);
    } else {
      setSubmitted(false);
    }
  };

  return (
    <div className="form-container">
      <form noValidate onSubmit={handleSubmit}>
        <h2>Kontakta oss</h2>
        <p>Fyll i formuläret så återkommer vi till dig.</p>

        <div className="form-group">
          <label htmlFor="name">Namn</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Ditt namn"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={errors.name ? "input-error" : ""}
          />
          {errors.name && (
            <span id="name-error" className="error-message" role="alert">
              {errors.name}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">E-post</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="namn@exempel.se"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={errors.email ? "input-error" : ""}
          />
          {errors.email && (
            <span id="email-error" className="error-message" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <button type="submit">Skicka</button>

        {submitted && (
          <p className="success-message" role="status">
            Tack! Ditt formulär har skickats.
          </p>
        )}
      </form>
    </div>
  );
}
