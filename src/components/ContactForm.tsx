import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import { Send, Mail, CheckCircle2, AlertCircle } from 'lucide-react';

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
    <section
      id="contact-form"
      className="relative py-24 px-6 overflow-hidden border-t border-white/[0.08]"
    >
      <div className="relative max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-full border border-white/10 bg-white/[0.04] text-[#60a5fa] [.light_&]:text-[#2563eb] text-xs font-semibold tracking-wider uppercase">
            <Mail size={14} />
            Let&apos;s Connect
          </div>

          <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
            Have a project in mind?
          </h2>

          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Feel free to send me a message. I&apos;ll get back to you as soon as
            possible.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="glass-panel max-w-3xl mx-auto p-6 md:p-8 rounded-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-300">
                Your Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Enter your name"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder:text-gray-500 outline-none transition focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20"
              />
            </div>

            <div>
              <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-300">
                Your Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder:text-gray-500 outline-none transition focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20"
              />
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="subject" className="block mb-2 text-sm font-medium text-gray-300">
              Subject
            </label>

            <input
              id="subject"
              name="subject"
              type="text"
              required
              placeholder="What would you like to discuss?"
              className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder:text-gray-500 outline-none transition focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20"
            />
          </div>

          <div className="mt-5">
            <label htmlFor="message" className="block mb-2 text-sm font-medium text-gray-300">
              Message
            </label>

            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Write your message..."
              className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder:text-gray-500 outline-none resize-none transition focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20"
            />
          </div>

          {status === 'success' && (
            <div className="mt-5 flex items-center gap-2 text-emerald-500 text-sm">
              <CheckCircle2 size={18} />
              Message sent successfully!
            </div>
          )}

          {status === 'error' && (
            <div className="mt-5 flex items-center gap-2 text-red-400 text-sm">
              <AlertCircle size={18} />
              Something went wrong. Please try again.
            </div>
          )}

          <button
            type="submit"
            disabled={isSending}
            className="btn-primary mt-7 w-full md:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSending ? 'Sending...' : 'Send Message'}
            {!isSending && <Send size={16} />}
          </button>

          <p className="mt-4 text-xs text-gray-500">
            Your message will be securely delivered through Formspree.
          </p>
        </motion.form>
      </div>
    </section>
  );
}
