import { useState, useEffect } from "react";
import {
  Mail,
  Github,
  Linkedin,
  Code2,
  Clock,
  Send,
  Copy,
  Check,
  MessageSquare,
} from "lucide-react";
import { personal } from "../../data/personal";
import ScrollFloat from "../ui/ScrollFloat";
import { useToast } from "../ui/Toast";
import LightRays from "../ui/LightRays";
import { useTheme } from "../../context/ThemeContext";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Software Engineering Opportunity / Project Discussion",
    message: "",
  });

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setLocalTime(new Intl.DateTimeFormat("en-US", options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    showToast("Email Copied!", `${personal.email} copied to clipboard.`);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast("Missing Fields", "Please fill in your name, email, and message.");
      return;
    }

    setIsSubmitting(true);
    const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
      formData.subject || `Message from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    setTimeout(() => {
      setIsSubmitting(false);
      window.location.href = mailtoUrl;
      showToast("Opening Email Client...", "Your email composer has been launched.");
      setFormData({ name: "", email: "", subject: "Software Engineering Opportunity / Project Discussion", message: "" });
    }, 500);
  };

  const contactCards = [
    {
      icon: Mail,
      label: "Email",
      value: personal.email,
      href: `mailto:${personal.email}`,
      action: handleCopyEmail,
    },
    {
      icon: Github,
      label: "GitHub",
      value: "@KarthikAkshaj",
      href: personal.github,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "in/karthik-akshaj",
      href: personal.linkedin,
    },
    {
      icon: Code2,
      label: "Codeforces",
      value: "Expert (1600+)",
      href: personal.codeforces,
    },
  ];

  const { isDark } = useTheme();

  return (
    <section id="contact" className="py-24 md:py-32 px-6 bg-bg-primary relative overflow-hidden">
      {/* Top-Center Interactive Stage Spotlight Light Rays */}
      <LightRays
        raysOrigin="top-center"
        raysColor={isDark ? "#8B5CF6" : "#C4B5FD"}
        raysSpeed={1.2}
        lightSpread={0.85}
        rayLength={2.4}
        followMouse={true}
        mouseInfluence={0.15}
        noiseAmount={0.04}
        distortion={0.05}
        saturation={isDark ? 1.3 : 1.1}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center">
          <ScrollFloat className="font-mono text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary justify-center">
            Get in Touch
          </ScrollFloat>
          <p className="text-text-secondary text-sm md:text-base mt-4 leading-relaxed max-w-lg">
            Whether you have an engineering opportunity, a project idea, or just want to chat about software engineering & AI — my inbox is always open.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Info & Clock */}
          <div className="lg:col-span-5 space-y-4">
            {/* Live Clock Card */}
            <div className="p-5 rounded-2xl bg-bg-card border border-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-accent/10 text-accent">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-xs font-mono text-text-muted">Local Time (Hyderabad, IN)</p>
                  <p className="font-mono text-lg font-bold text-text-primary mt-0.5">
                    {localTime || "Loading..."} <span className="text-xs text-text-muted font-normal">IST (UTC+5:30)</span>
                  </p>
                </div>
              </div>
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
            </div>

            {/* Contact Method Cards */}
            {contactCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className="p-4 rounded-2xl bg-bg-card border border-border hover:border-border-accent/60 transition-all duration-200 flex items-center justify-between group"
                >
                  <a
                    href={card.href}
                    target={card.label === "Email" ? undefined : "_blank"}
                    rel={card.label === "Email" ? undefined : "noopener noreferrer"}
                    className="flex items-center gap-3 min-w-0 flex-1"
                  >
                    <div className="p-2.5 rounded-xl bg-bg-secondary border border-border group-hover:border-accent/40 group-hover:bg-accent/10 transition-colors">
                      <Icon size={18} className="text-text-muted group-hover:text-accent transition-colors" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-text-muted">{card.label}</p>
                      <p className="font-mono text-sm font-semibold text-text-primary group-hover:text-accent transition-colors truncate">
                        {card.value}
                      </p>
                    </div>
                  </a>

                  {card.action && (
                    <button
                      type="button"
                      onClick={card.action}
                      className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-colors"
                      title="Copy email"
                      aria-label="Copy email"
                    >
                      {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Interactive Message Composer */}
          <div className="lg:col-span-7 p-6 md:p-8 rounded-3xl bg-bg-card/90 border border-border-accent/40 backdrop-blur-2xl shadow-xl shadow-accent/5">
            <div className="flex items-center gap-2 text-text-primary font-mono text-lg font-bold mb-1">
              <MessageSquare size={18} className="text-accent" />
              <span>Send a Direct Message</span>
            </div>
            <p className="text-xs font-mono text-text-muted mb-6">
              Drop a note below and it will launch right in your mail client.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-text-secondary mb-1.5 font-medium">
                    Your Name <span className="text-accent">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Smith"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-bg-secondary border border-border focus:border-accent text-text-primary placeholder:text-text-muted focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-text-secondary mb-1.5 font-medium">
                    Your Email <span className="text-accent">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-bg-secondary border border-border focus:border-accent text-text-primary placeholder:text-text-muted focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-text-secondary mb-1.5 font-medium">
                  Subject
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Software Engineering Opportunity / Project Discussion"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-bg-secondary border border-border focus:border-accent text-text-primary placeholder:text-text-muted focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-text-secondary mb-1.5 font-medium">
                  Message <span className="text-accent">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Hi Karthik, I came across your portfolio and would love to chat about..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-bg-secondary border border-border focus:border-accent text-text-primary placeholder:text-text-muted focus:outline-none transition-colors resize-none font-sans text-xs md:text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-accent text-white font-mono text-sm font-semibold hover:bg-accent-dim transition-all duration-200 shadow-lg shadow-accent/25 hover:shadow-accent/40 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Preparing Message...</span>
                ) : (
                  <>
                    <Send size={15} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
