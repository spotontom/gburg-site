'use client';

import styles from './contact.module.css';

const email = "msshemofamily@gmail.com";

function composeEmail(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const body = [data.get("message"), "", data.get("name"), data.get("email")].join("\r\n");
  window.location.href = `mailto:${email}?subject=Bearadise%20cabin%20inquiry&body=${encodeURIComponent(body)}`;
}

export default function ContactPage() {
  return (
    <section>
      <h1>Contact Us</h1>
      <p>We’d love to help you plan your perfect Smoky Mountain escape.</p>

      <form
        action={`mailto:${email}`}
        onSubmit={composeEmail}
        method="POST"
        encType="text/plain"
        style={{ maxWidth: '600px' }}
      >
        <div style={{ marginBottom: '1.5rem' }}>
          <label htmlFor="name" style={labelStyle}>Full Name</label>
          <input type="text" id="name" name="name" required style={inputStyle} />
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label htmlFor="email" style={labelStyle}>Email Address</label>
          <input type="email" id="email" name="email" required style={inputStyle} />
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label htmlFor="message" style={labelStyle}>Message</label>
          <textarea id="message" name="message" rows="5" required style={textareaStyle} />
        </div>

        <div className={styles.actions}>
          <button type="submit" className={styles.compose}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="2" y="4" width="20" height="16" rx="3" />
              <path d="m3 6 9 7 9-7" />
            </svg>
            Send Message
          </button>
        </div>
      </form>
    </section>
  );
}

// 🪵 Custom inline styles for rustic/professional feel:
const labelStyle = {
  display: 'block',
  fontWeight: '600',
  marginBottom: '0.5rem',
  color: '#4b382f',
};

const inputStyle = {
  width: '100%',
  padding: '0.75rem',
  borderRadius: '6px',
  border: '1px solid #ccc',
  backgroundColor: '#fdfaf7',
  fontSize: '1rem',
};

const textareaStyle = {
  ...inputStyle,
  resize: 'vertical',
};
