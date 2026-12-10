import { useRef, useState } from 'react'
import type { ChangeEvent, FocusEvent, FormEvent } from 'react'
// import './ContactForm.css'

type FormValues = {
  name: string
  email: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

type Touched = Partial<Record<keyof FormValues, boolean>>

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validateField(field: keyof FormValues, value: string): string | undefined {
  const trimmed = value.trim()

  switch (field) {
    case 'name':
      if (!trimmed) return 'Ange ditt namn.'
      if (trimmed.length < 2) return 'Namnet måste innehålla minst 2 tecken.'
      if (trimmed.length > 100) return 'Namnet får vara högst 100 tecken.'
      return undefined
    case 'email':
      if (!trimmed) return 'Ange din e-postadress.'
      if (!EMAIL_REGEX.test(trimmed)) {
        return 'Ange en giltig e-postadress, till exempel namn@exempel.se.'
      }
      return undefined
  }
}

function validateAll(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  ;(Object.keys(values) as (keyof FormValues)[]).forEach((field) => {
    const message = validateField(field, values[field])
    if (message) errors[field] = message
  })
  return errors
}

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>({ name: '', email: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Touched>({})
  const [submitted, setSubmitted] = useState(false)

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const field = e.target.name as keyof FormValues
    const value = e.target.value

    setValues((prev) => ({ ...prev, [field]: value }))
    setSubmitted(false)

    // Uppdatera felmeddelandet direkt när fältet redan har besökts,
    // så att användaren ser att felet försvinner när det rättas.
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }))
    }
  }

  function handleBlur(e: FocusEvent<HTMLInputElement>) {
    const field = e.target.name as keyof FormValues

    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values[field]) }))
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const newErrors = validateAll(values)
    setErrors(newErrors)
    setTouched({ name: true, email: true })

    if (Object.keys(newErrors).length > 0) {
      setSubmitted(false)
      // Flytta fokus till första fältet med fel.
      if (newErrors.name) nameRef.current?.focus()
      else if (newErrors.email) emailRef.current?.focus()
      return
    }

    // Här skulle datan skickas till ett API.
    console.log('Skickar formulär:', {
      name: values.name.trim(),
      email: values.email.trim(),
    })

    setSubmitted(true)
    setValues({ name: '', email: '' })
    setErrors({})
    setTouched({})
  }

  const hasErrors = Object.values(errors).some(Boolean)

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <h2 className="contact-form__title">Kontakta oss</h2>

      {submitted && (
        <p className="contact-form__success" role="status">
          Tack! Ditt meddelande har skickats.
        </p>
      )}

      {hasErrors && (
        <p className="contact-form__summary" role="alert">
          Kontrollera formuläret – ett eller flera fält är felaktigt ifyllda.
        </p>
      )}

      <div className="contact-form__field">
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
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className={errors.name ? 'is-invalid' : undefined}
        />
        {errors.name && (
          <p id="name-error" className="contact-form__error">
            {errors.name}
          </p>
        )}
      </div>

      <div className="contact-form__field">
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
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className={errors.email ? 'is-invalid' : undefined}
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