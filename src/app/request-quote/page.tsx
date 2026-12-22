
'use client';

import { useState, type FormEvent } from 'react';
import { Shell, PageHero } from '@/components/Site';

export default function Quote() {
  const [message, setMessage] = useState('');

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const fields = [
      ['Customer name', 'name'],
      ['Company name', 'company'],
      ['Email address', 'email'],
      ['Phone / WhatsApp', 'phone'],
      ['Country', 'country'],
      ['Product family', 'productFamily'],
      ['Model number', 'modelNumber'],
      ['Required quantity', 'quantity'],
      ['Project / technical requirements', 'requirements'],
    ] as const;
    const details = fields
      .map(([label, key]) => `${label}: ${String(formData.get(key) || '').trim() || 'Not provided'}`)
      .join('\n');
    const subject = 'New Request for Quotation – Grovjoint India';
    const mailto = `mailto:info@grovejointindia.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`New customer enquiry received\n\n${details}`)}`;

    window.location.href = mailto;
    setMessage(
      'Your email app should open with the enquiry addressed to info@grovejointindia.com. Please review it and press Send to complete your enquiry.'
    );
  }

  return (
    <Shell>
      <PageHero
        eyebrow="Request a quote"
        title="Tell us what your project needs."
        copy="Send your product and size requirements to the Grovjoint India team. Fields marked required must be completed."
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 850 }}>
          <form
            className="contact-card"
            onSubmit={handleSubmit}
          >
            <div className="field">
              <label>Name *</label>
              <input
                name="name"
                required
                placeholder="Your name"
              />
            </div>

            <div className="field">
              <label>Company *</label>
              <input
                name="company"
                required
                placeholder="Company name"
              />
            </div>

            <div className="field">
              <label>Email *</label>
              <input
                name="email"
                type="email"
                required
                placeholder="name@company.com"
              />
            </div>

            <div className="field">
              <label>Phone / WhatsApp *</label>
              <input
                name="phone"
                required
                placeholder="Country code + number"
              />
            </div>

            <div className="field">
              <label>Country *</label>
              <input
                name="country"
                required
                placeholder="Country"
              />
            </div>

            <div className="field">
              <label>Product family *</label>
              <select name="productFamily" required defaultValue="">
                <option value="" disabled>
                  Choose product family
                </option>
                <option value="Couplings">Couplings</option>
                <option value="Elbows & bends">Elbows & bends</option>
                <option value="Tees & crosses">Tees & crosses</option>
                <option value="Mechanical tees">Mechanical tees</option>
                <option value="Reducers">Reducers</option>
                <option value="Flanges & adaptors">
                  Flanges & adaptors
                </option>
                <option value="End caps">End caps</option>
              </select>
            </div>

            <div className="field">
              <label>Model number *</label>
              <input
                name="modelNumber"
                required
                placeholder="e.g. GJRC50G"
              />
            </div>

            <div className="field">
              <label>Required quantity *</label>
              <input
                name="quantity"
                type="number"
                min="1"
                required
                placeholder="Quantity and unit"
              />
            </div>

            <div className="field full">
              <label>Project / technical requirements</label>
              <textarea
                name="requirements"
                rows={5}
                placeholder="Product size, pressure class, standard, destination and any other requirements"
              />
            </div>

            <button
              className="button"
              type="submit"
              style={{ border: 0, marginTop: 22 }}
            >
              Submit enquiry
            </button>

            {message && (
              <div
                className="notice"
                role="status"
                style={{ marginTop: 18 }}
              >
                {message}
              </div>
            )}
          </form>
        </div>
      </section>
    </Shell>
  );
}
