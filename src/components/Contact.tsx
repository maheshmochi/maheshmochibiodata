import { motion } from 'motion/react';
import { Mail, Github, Linkedin } from 'lucide-react';

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 relative px-6 z-10 border-t border-white/[0.08] bg-[var(--section-alt)]"
    >
      <div
        className="max-w-4xl mx-auto"
        itemScope
        itemType="https://schema.org/Person"
      >
        <meta itemProp="name" content="Mahesh Mochi" />
        <meta itemProp="email" content="parmarmahesh.b1234@gmail.com" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-5">
            Let&apos;s <span className="text-gradient">Connect</span>
          </h2>

          <p className="text-white/60 max-w-lg mx-auto text-base md:text-lg leading-relaxed">
            I&apos;m currently looking for frontend development internship and
            junior opportunities. If you&apos;d like to discuss a project,
            opportunity, or simply connect, feel free to reach out!
          </p>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center">
          <a
            href="mailto:parmarmahesh.b1234@gmail.com"
            aria-label="Send an email to Mahesh Mochi"
            itemProp="email"
            className="btn-primary"
          >
            <Mail size={18} aria-hidden="true" />
            <span>Email Me</span>
          </a>

          <a
            href="https://linkedin.com/in/maheshmochi"
            aria-label="Connect with Mahesh Mochi on LinkedIn"
            itemProp="sameAs"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <Linkedin className="text-[#60a5fa] [.light_&]:text-[#2563eb]" size={18} aria-hidden="true" />
            <span>LinkedIn</span>
          </a>

          <a
            href="https://github.com/maheshmochi"
            aria-label="Visit Mahesh Mochi GitHub Profile"
            itemProp="sameAs"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <Github size={18} aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
}
