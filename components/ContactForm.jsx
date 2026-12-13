import React, { useState } from 'react';

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner section-wrap">
        <div className="contact-copy"><p className="eyebrow"><span className="eyebrow-line" />YOUR NEXT CHAPTER</p><h2>Let’s make<br /><em>it unforgettable.</em></h2><p>Tell us what you love, and we’ll help you find your kind of India.</p><a className="contact-email" href="mailto:hello@roamindia.example">hello@roamindia.example <span>↗</span></a></div>
        <form className="contact-form" onSubmit={(event) => { event.preventDefault(); setSent(true); }} onChange={() => sent && setSent(false)}>
          <label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" type="text" placeholder="What should we call you?" required />
          <label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" placeholder="you@example.com" required />
          <label htmlFor="contact-message">What are you dreaming of?</label><textarea id="contact-message" name="message" rows="3" placeholder="A mountain morning? A street-food adventure?" required />
          <button className="button button-dark" type="submit">{sent ? 'Thanks — we’ll be in touch!' : 'Send us a note'} <span aria-hidden="true">↗</span></button>
          {sent && <p className="form-success" role="status">Your note is ready—thanks for sharing your travel plans with us.</p>}
        </form>
      </div>
    </section>
  );
}
