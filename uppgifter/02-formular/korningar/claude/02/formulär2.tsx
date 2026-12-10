import { useRef, useState } from 'react'
import type { ChangeEvent, FocusEvent, FormEvent } from 'react'
// import './ContactForm.css'

type FieldName = 'name' | 'email'
type FormValues = Record<FieldName, string>
type FormErrors = Partial<Record<FieldName, string>>
type TouchedFields = Partial<Record<FieldName, boolean>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validateField(field: FieldName, rawValue: string): string | undefined {
  const value = rawValue.trim()

  switch (field) {
    case 'name':
      if (!value) return 'Ange ditt namn.'
      if (value.length < 2) return 'Namnet måste innehålla minst 2 tecken.'
      if (value.length > 100) return 'Namnet får vara högst 100 tecken.'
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
  const [values, setValues] = useState<FormValues>({ name: '', email: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<TouchedFields>({})
  const [submitted, setSubmitted] = useState(false)

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const field = event.target.name as FieldName
    const value = event.target.value

    setValues((prev) => ({ ...prev, [field]: value }))
    setSubmitted(false)

    // Visa fel direkt vid inmatning först när fältet har lämnats en gång,
    // så att användaren inte möts av fel medan hen fortfarande skriver.
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }))
    }
  }

  function handleBlur(event: FocusEvent<HTMLInputElement>) {
    const field = event.target.name as FieldName
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values[field]) }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const newErrors = validateAll(values)
    setErrors(newErrors)
    setTouched({ name: true, email: true })

    if (Object.keys(newErrors).length > 0) {
      setSubmitted(false)
      // Flytta fokus till första fältet med fel.
      if (newErrors.name) nameRef.current?.focus()
      else emailRef.current?.focus()
      return
    }

    // Här skulle formuläret skickas till ett API.
    console.log('Skickar formulär:', {
      name: values.name.trim(),
      email: values.email.trim(),
    })

    setSubmitted(true)
    setValues({ name: '', email: '' })
    setErrors({})
    setTouched({})
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      {submitted && (
        <p className="contact-form__success" role="status">
          Tack! Ditt meddelande har skickats.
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
          aria-invalid={errors.name ? 'true' : 'false'}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className={errors.name ? 'contact-form__input--invalid' : undefined}
        />
        {errors.name && (
          <p id="name-error" className="contact-form__error" role="alert">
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
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className={errors.email ? 'contact-form__input--invalid' : undefined}
        />
        {errors.email && (
          <p id="email-error" className="contact-form__error" role="alert">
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