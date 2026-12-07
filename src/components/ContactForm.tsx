import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MessageSquare,
  Send,
  ShieldCheck,
  Tag,
  User,
} from 'lucide-react';
import './contactForm.css';

export default function ContactForm() {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSending(true);
    setStatus('idle');

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch('https://formspree.io/f/mrpeelbw', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact-form" className="cf-section">
      <div className="cf-glow" aria-hidden="true" />

      <div className="cf-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="cf-heading"
        >
          <div className="cf-eyebrow">
            <Mail size={14} aria-hidden="true" />
            <span>Direct Message</span>
          </div>

          <h2 className="cf-title">
            Have a project <span>in mind?</span>
          </h2>

          <p className="cf-subtitle">
            Feel free to send me a message. I&apos;ll get back to you as soon as
            possible.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="cf-card"
        >
          <div className="cf-grid-2">
            <div className="cf-field">
              <label htmlFor="name" className="cf-label">
                <User size={14} aria-hidden="true" />
                <span>Your Name</span>
              </label>

              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Enter your name"
                className="cf-input"
              />
            </div>

            <div className="cf-field">
              <label htmlFor="email" className="cf-label">
                <Mail size={14} aria-hidden="true" />
                <span>Your Email</span>
              </label>

              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="cf-input"
              />
            </div>
          </div>

          <div className="cf-field cf-field-space">
            <label htmlFor="subject" className="cf-label">
              <Tag size={14} aria-hidden="true" />
              <span>Subject</span>
            </label>

            <input
              id="subject"
              name="subject"
              type="text"
              required
              placeholder="What would you like to discuss?"
              className="cf-input"
            />
          </div>

          <div className="cf-field cf-field-space">
            <label htmlFor="message" className="cf-label">
              <MessageSquare size={14} aria-hidden="true" />
              <span>Message</span>
            </label>

            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Write your message..."
              className="cf-textarea"
            />
          </div>

          {status === 'success' && (
            <div className="cf-alert cf-alert-success" role="status">
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>Message sent successfully!</span>
            </div>
          )}

          {status === 'error' && (
            <div className="cf-alert cf-alert-error" role="alert">
              <AlertCircle size={18} aria-hidden="true" />
              <span>Something went wrong. Please try again.</span>
            </div>
          )}

          <div className="cf-actions">
            <button
              type="submit"
              disabled={isSending}
              className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <span>{isSending ? 'Sending...' : 'Send Message'}</span>
              {!isSending && <Send size={16} aria-hidden="true" />}
            </button>

            <p className="cf-note">
              <ShieldCheck size={15} aria-hidden="true" />
              <span>Your message will be securely delivered through Formspree.</span>
            </p>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
