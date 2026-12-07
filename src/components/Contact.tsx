import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { WHATSAPP_DISPLAY_NUMBER, WHATSAPP_URL } from '../utils/whatsapp';
import './contact.css';

const directChannels = [
  {
    label: 'WhatsApp',
    value: WHATSAPP_DISPLAY_NUMBER,
    href: WHATSAPP_URL,
    ariaLabel: `Chat with Mahesh Mochi on WhatsApp (${WHATSAPP_DISPLAY_NUMBER})`,
    external: true,
    isWhatsApp: true,
    icon: WhatsAppIcon,
  },
  {
    label: 'Email',
    value: 'parmarmahesh.b1234@gmail.com',
    href: 'mailto:parmarmahesh.b1234@gmail.com',
    ariaLabel: 'Send an email to Mahesh Mochi',
    external: false,
    isWhatsApp: false,
    icon: Mail,
  },
];

const socialChannels = [
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/maheshmochi',
    href: 'https://linkedin.com/in/maheshmochi',
    ariaLabel: 'Connect with Mahesh Mochi on LinkedIn',
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    value: 'github.com/maheshmochi',
    href: 'https://github.com/maheshmochi',
    ariaLabel: 'Visit Mahesh Mochi GitHub profile',
    icon: Github,
  },
  {
    label: 'Instagram',
    value: '@maheshmochi18',
    href: 'https://instagram.com/maheshmochi18',
    ariaLabel: 'Follow Mahesh Mochi on Instagram',
    icon: Instagram,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="connect-section">
      <div className="connect-glow" aria-hidden="true" />

      <div
        className="connect-container"
        itemScope
        itemType="https://schema.org/Person"
      >
        <meta itemProp="name" content="Mahesh Mochi" />
        <meta itemProp="email" content="parmarmahesh.b1234@gmail.com" />
        <meta itemProp="telephone" content={WHATSAPP_DISPLAY_NUMBER} />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="connect-header"
        >
          <div className="connect-badge">
            <span className="connect-badge-dot" aria-hidden="true" />
            <span>Open to Opportunities</span>
          </div>

          <h2 className="connect-title">
            LET&apos;S <span className="text-gradient">CONNECT</span>
          </h2>

          <p className="connect-subtitle">
            Have an idea, project, or opportunity in mind? Let&apos;s connect
            and turn it into something meaningful.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="connect-cta-row"
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Let's Talk on WhatsApp (${WHATSAPP_DISPLAY_NUMBER})`}
            className="connect-whatsapp-btn"
          >
            <WhatsAppIcon size={19} aria-hidden={true} />
            <span>Let&apos;s Talk on WhatsApp</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>

          <a
            href="mailto:parmarmahesh.b1234@gmail.com"
            aria-label="Send an email to Mahesh Mochi"
            itemProp="email"
            className="btn-secondary connect-email-btn"
          >
            <Mail size={18} aria-hidden="true" />
            <span>Send an Email</span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="connect-panel"
        >
          <div className="connect-direct-grid">
            {directChannels.map((channel) => {
              const Icon = channel.icon;

              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  aria-label={channel.ariaLabel}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  className="connect-channel-card"
                >
                  <div className="connect-channel-left">
                    <span
                      className={`connect-channel-icon ${
                        channel.isWhatsApp ? 'is-whatsapp' : ''
                      }`}
                    >
                      <Icon size={18} aria-hidden={true} />
                    </span>

                    <div className="connect-channel-meta">
                      <span className="connect-channel-label">
                        {channel.label}
                      </span>
                      <span className="connect-channel-value">
                        {channel.value}
                      </span>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={16}
                    className="connect-channel-arrow"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>

          <div className="connect-social-grid">
            {socialChannels.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.ariaLabel}
                  itemProp="sameAs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="connect-channel-card"
                >
                  <div className="connect-channel-left">
                    <span className="connect-channel-icon">
                      <Icon size={18} aria-hidden={true} />
                    </span>

                    <div className="connect-channel-meta">
                      <span className="connect-channel-label">
                        {social.label}
                      </span>
                      <span className="connect-channel-value">
                        {social.value}
                      </span>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={16}
                    className="connect-channel-arrow"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
