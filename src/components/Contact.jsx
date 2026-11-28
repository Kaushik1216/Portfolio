import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Code2,
  Copy,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon, TwitterIcon } from './BrandIcons';
import { profileData } from '../data/portfolioData';
import '../style/contact.css';

export default function Contact() {
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', text: string }
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formRef.current || sending) return;

    setSending(true);
    setStatus(null);
    try {
      await emailjs.sendForm(
        'service_8yv3on1',
        'template_71fj839',
        formRef.current,
        { publicKey: '46M5VR9yZGLRuZYYn' }
      );
      setStatus({
        type: 'success',
        text: 'Message delivered! I will get back to you soon.',
      });
      formRef.current.reset();
    } catch (err) {
      const formData = new FormData(formRef.current);
      const senderName = formData.get('name') || '';
      const senderEmail = formData.get('email') || '';
      const subject = formData.get('subject') || 'Portfolio Inquiry';
      const body = formData.get('text') || '';
      const mailtoHref = `mailto:${profileData.email}?subject=${encodeURIComponent(
        `[Portfolio] ${subject}`
      )}&body=${encodeURIComponent(
        `From: ${senderName} (${senderEmail})\n\n${body}`
      )}`;

      console.error('EmailJS delivery failed:', err);
      setStatus({
        type: 'error',
        text: 'Email service could not deliver right now — send directly via your mail app or copy email below.',
        mailtoHref,
      });
    } finally {
      setSending(false);
    }
  };

  const socials = [
    { name: 'GitHub', href: profileData.github, icon: GitHubIcon, handle: '@Kaushik1216' },
    { name: 'LinkedIn', href: profileData.linkedin, icon: LinkedInIcon, handle: 'kaushik-vishwakarma' },
    { name: 'LeetCode', href: profileData.leetcode, icon: Code2, handle: 'Knight • 2089' },
    { name: 'Twitter / X', href: profileData.twitter, icon: TwitterIcon, handle: '@Undefinekaushik' },
  ];

  return (
    <motion.div
      className="contact-page"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="section-header">
        <span className="glass-pill">Get In Touch</span>
        <h1 className="section-title">
          Let’s <span className="gradient-text">Connect</span>
        </h1>
        <p className="section-subtitle">
          Open to discussions around Applied AI / ML Engineering, Agentic Systems, Research Collaborations, and Open Source.
        </p>
      </div>

      <div className="contact-grid">
        {/* FORM PANEL */}
        <motion.form
          ref={formRef}
          onSubmit={handleSubmit}
          className="contact-form-card glass-surface sheen-card"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
        >
          <h2 className="contact-card-title font-display">Send a Message</h2>

          <div className="contact-row-2">
            <label className="contact-field">
              <span className="field-label">Full Name</span>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                required
                className="glass-input"
              />
            </label>

            <label className="contact-field">
              <span className="field-label">Email Address</span>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                required
                className="glass-input"
              />
            </label>
          </div>

          <label className="contact-field">
            <span className="field-label">Subject</span>
            <input
              type="text"
              name="subject"
              placeholder="AI / ML Role or Collaboration"
              required
              className="glass-input"
            />
          </label>

          <label className="contact-field">
            <span className="field-label">Message</span>
            <textarea
              name="text"
              rows={5}
              placeholder="Write your message here..."
              required
              className="glass-input contact-textarea"
            />
          </label>

          <AnimatePresence>
            {status && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`contact-toast glass-subtle ${
                  status.type === 'success' ? 'is-success' : 'is-error'
                }`}
              >
                <span>{status.text}</span>
                {status.mailtoHref && (
                  <a href={status.mailtoHref} className="glass-chip toast-mailto-link">
                    <Mail size={14} />
                    <span>Open in Mail App</span>
                  </a>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={sending}
            className="glass-btn-primary contact-submit-btn"
          >
            <Send size={16} />
            <span>{sending ? 'Sending...' : 'Send Message'}</span>
          </button>
        </motion.form>

        {/* INFO + SOCIALS PANEL */}
        <motion.div
          className="contact-info-col"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.14 }}
        >
          <div className="contact-info-card glass-surface sheen-card">
            <div className="contact-status-line">
              <span className="status-dot" />
              <span className="font-mono">Open to AI/ML & Systems Roles</span>
            </div>

            <h2 className="contact-card-title font-display">{profileData.name}</h2>
            <p className="contact-role-line">{profileData.role} @ {profileData.company}</p>

            <div className="contact-meta-list">
              <div className="contact-meta-item glass-subtle">
                <MapPin size={16} className="meta-icon" />
                <div>
                  <span className="meta-k font-mono">Location</span>
                  <span className="meta-v">{profileData.location}</span>
                </div>
              </div>

              <div className="contact-meta-item glass-subtle">
                <Sparkles size={16} className="meta-icon" />
                <div>
                  <span className="meta-k font-mono">Open Source</span>
                  <span className="meta-v">Always Building • 118+ Merged PRs</span>
                </div>
              </div>

              <div className="contact-meta-item glass-subtle">
                <Mail size={16} className="meta-icon" />
                <div className="email-copy-row">
                  <div>
                    <span className="meta-k font-mono">Direct Email</span>
                    <span className="meta-v">{profileData.email}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="glass-chip copy-email-btn"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-socials-grid">
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="social-glass-tile glass-surface glass-surface-interactive sheen-card"
                >
                  <span className="social-icon-wrap">
                    <Icon size={20} />
                  </span>
                  <span className="social-name font-display">{s.name}</span>
                  <span className="social-handle font-mono">{s.handle}</span>
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
