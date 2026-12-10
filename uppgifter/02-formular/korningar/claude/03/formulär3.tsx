import { useRef, useState } from 'react'
import type { ChangeEvent, FocusEvent, FormEvent } from 'react'
// import './ContactForm.css'

type FieldName = 'name' | 'email'
type FormValues = Record<FieldName, string>
type FormErrors = Partial<Record<FieldName, string>>
type FormTouched = Partial<Record<FieldName, boolean>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const INITIAL_VALUES: FormValues = { name: '', email: '' }

function validateField(field: FieldName, rawValue: string): string | undefined {
  const value = rawValue.trim()

  switch (field) {
    case 'name':
      if (!value) return 'Ange ditt namn.'
      if (value.length < 2) return 'Namnet måste vara minst 2 tecken.'
      if (value.length > 50) return 'Namnet får vara högst 50 tecken.'
      return undefined
    case 'email':
      if (!value) return 'Ange din e-postadress.'
      if (!EMAIL_PATTERN.test(value)) {
        return 'Ange en giltig e-postadress, till exempel namn@exempel.se.'
      }
      return undefined
  }
}

function validateAll(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  ;(Object.keys(values) as FieldName[]).forEach((field) => {
    const message = validateField(field, values[field])
    if (message) errors[field] = message
  })
  return errors
}

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<FormTouched>({})
  const [submitted, setSubmitted] = useState(false)

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const field = e.target.name as FieldName
    const value = e.target.value

    setValues((prev) => ({ ...prev, [field]: value }))
    setSubmitted(false)

    // Validera löpande först när fältet har besökts, så att
    // användaren inte får fel medan hen fortfarande skriver första gången.
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }))
    }
  }

  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    const field = e.target.name as FieldName
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values[field]) }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const newErrors = validateAll(values)
    setErrors(newErrors)
    setTouched({ name: true, email: true })

    if (Object.keys(newErrors).length > 0) {
      setSubmitted(false)
      // Flytta fokus till första fältet med fel
      if (newErrors.name) nameRef.current?.focus()
      else emailRef.current?.focus()
      return
    }

    // Här skulle man skicka datan till en server
    console.log('Skickat:', {
      name: values.name.trim(),
      email: values.email.trim(),
    })

    setSubmitted(true)
    setValues(INITIAL_VALUES)
    setErrors({})
    setTouched({})
  }

  const errorCount = Object.values(errors).filter(Boolean).length

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit}>
      <h2 className="contact-form__title">Kontakta oss</h2>

      {errorCount > 0 && (
        <p className="contact-form__summary" role="alert">
          Formuläret innehåller {errorCount} fel. Rätta dem och försök igen.
        </p>
      )}

      {submitted && (
        <p className="contact-form__success" role="status">
          Tack! Ditt meddelande har skickats.
        </p>
      )}

      <div className={`contact-form__field${errors.name ? ' contact-form__field--invalid' : ''}`}>
        <label htmlFor="name">Namn</label>
        <input
          ref={nameRef}
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={errors.name ? 'true' : 'false'}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <p id="name-error" className="contact-form__error">
            {errors.name}
          </p>
        )}
      </div>

      <div className={`contact-form__field${errors.email ? ' contact-form__field--invalid' : ''}`}>
        <label htmlFor="email">E-post</label>
        <input
          ref={emailRef}
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <p id="email-error" className="contact-form__error">
            {errors.email}
          </p>
        )}
      </div>

      <button type="submit" className="contact-form__button">
        Skicka
      </button>
    </form>
  )
}