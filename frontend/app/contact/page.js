'use client';

import { useState } from 'react';

const empty = { name: '', email: '', company: '', service: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState(null); // {type, text}
  const [loading, setLoading] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch('/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus({ type: 'ok', text: 'Thank you! Your message has been sent. We will contact you soon.' });
        setForm(empty);
      } else {
        setStatus({ type: 'err', text: `Could not send your message (error ${res.status}). Please check your details and try again.` });
      }
    } catch {
      setStatus({ type: 'err', text: 'Network error. Please try again later.' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <div className="page-head">
        <div className="eyebrow">Contact</div>
        <h1>Let’s <span className="grad">talk</span></h1>
        <p>Tell us about your project and we’ll get back to you.</p>
      </div>
      <form className="form-wrap" onSubmit={submit}>
        <div className="row">
          <div className="field">
            <label htmlFor="name">Name *</label>
            <input id="name" name="name" required maxLength={120} value={form.name} onChange={update} />
          </div>
          <div className="field">
            <label htmlFor="email">Email *</label>
            <input id="email" name="email" type="email" required value={form.email} onChange={update} />
          </div>
        </div>
        <div className="row">
          <div className="field">
            <label htmlFor="company">Company</label>
            <input id="company" name="company" maxLength={120} value={form.company} onChange={update} />
          </div>
          <div className="field">
            <label htmlFor="service">Service</label>
            <select id="service" name="service" value={form.service} onChange={update}>
              <option value="">Select…</option>
              <option>Custom Software</option>
              <option>AI Solutions</option>
              <option>Automation</option>
              <option>Consulting</option>
              <option>Other</option>
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="message">Message *</label>
          <textarea id="message" name="message" required maxLength={5000} value={form.message} onChange={update} />
        </div>
        <button className="btn btn-primary" disabled={loading}>{loading ? 'Sending…' : 'Send message'}</button>
        {status && <div className={`msg ${status.type}`}>{status.text}</div>}
      </form>
    </div>
  );
}
