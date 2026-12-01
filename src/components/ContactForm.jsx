import { useState } from 'react'
import { Check, Send } from 'lucide-react'
import Button from './Button.jsx'

export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.reportValidity()) return
    setError('')
    setSent(true)
    form.reset()
  }
  return (
    <form className="contact-form" onSubmit={submit} data-reveal>
      <label>
        Your name
        <input
          name="name"
          placeholder="The name we should use"
          required
          minLength="2"
          autoComplete="name"
        />
      </label>
      <label>
        Email address
        <input
          name="email"
          type="email"
          placeholder="you@example.com"
          required
          autoComplete="email"
        />
      </label>
      <label>
        What are you thinking about?
        <select name="topic" defaultValue="">
          <option value="" disabled>
            Choose a starting point
          </option>
          <option>Brand identity</option>
          <option>Digital experience</option>
          <option>Something else entirely</option>
        </select>
      </label>
      <label>
        A little more about it
        <textarea
          name="message"
          placeholder="A few words is plenty to start…"
          rows="4"
          required
          minLength="10"
        />
      </label>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      {sent && (
        <p className="form-success" role="status">
          <Check size={16} /> Thanks — your note is ready. We’ll be in touch soon.
        </p>
      )}
      <Button type="submit">
        Send your note <Send size={15} />
      </Button>
      <span className="form-note">We’ll only use your details to reply.</span>
    </form>
  )
}
