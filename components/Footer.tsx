"use client";

import { motion } from "framer-motion";
import { FiHeart, FiGithub, FiLinkedin, FiTwitter, FiMail } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: FiGithub,
      href: "https://github.com/lahari",
      label: "GitHub",
      color: "hover:text-slate-300",
    },
    {
      icon: FiLinkedin,
      href: "https://linkedin.com/in/lahari-mutyala-7a6930292",
      label: "LinkedIn",
      color: "hover:text-blue-400",
    },
    {
      icon: SiLeetcode,
      href: "https://leetcode.com/lahari",
      label: "LeetCode",
      color: "hover:text-orange-400",
    },
    {
      icon: FiTwitter,
      href: "https://twitter.com/lahari_dev",
      label: "Twitter",
      color: "hover:text-cyan-400",
    },
    {
      icon: FiMail,
      href: "mailto:laharimutyala3448@gmail.com",
      label: "Email",
      color: "hover:text-purple-400",
    },
  ];

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Achievements", href: "#achievements" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-blue-400/10">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold gradient-text mb-4">
                &lt;Lahari /&gt;
              </h3>
              <p className="text-slate-400 leading-relaxed max-w-md mb-6">
                Full-Stack Web Developer passionate about building beautiful and
                responsive web applications. Currently pursuing AI & Machine Learning
                at BVCITS and looking for opportunities to learn and grow.
              </p>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    className={`p-3 glass rounded-lg transition-all duration-300 group ${social.color}`}
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4 text-slate-200">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-slate-400 hover:text-blue-400 transition-colors duration-300 inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-blue-400 group-hover:w-4 transition-all duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-lg font-semibold mb-4 text-slate-200">
              Get In Touch
            </h4>
            <ul className="space-y-3 text-slate-400">
              <li>
                <a
                  href="mailto:laharimutyala3448@gmail.com"
                  className="hover:text-blue-400 transition-colors duration-300"
                >
                  laharimutyala3448@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+919703884032"
                  className="hover:text-blue-400 transition-colors duration-300"
                >
                  +91 9703884032
                </a>
              </li>
              <li className="text-slate-500">Amalapuram, Andhra Pradesh</li>
              <li className="mt-4">
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center gap-2 px-4 py-2 glass rounded-lg hover:bg-white/10 transition-all duration-300 text-sm border border-blue-400/30 hover:border-blue-400/60"
                >
                  Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-blue-400/10" />

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-slate-400 text-sm text-center sm:text-left">
            © {currentYear} Lahari. All rights reserved.
          </p>

          <motion.p
            className="text-slate-400 text-sm flex items-center gap-1"
            whileHover={{ scale: 1.05 }}
          >
            Built with{" "}
            <motion.span
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            >
              <FiHeart className="text-red-500 inline" />
            </motion.span>{" "}
            using{" "}
            <span className="gradient-text font-semibold">Next.js & Framer Motion</span>
          </motion.p>

          <div className="flex gap-4 text-xs text-slate-500">
            <a href="#" className="hover:text-blue-400 transition-colors">
              Privacy Policy
            </a>
            <span>•</span>
            <a href="#" className="hover:text-blue-400 transition-colors">
              Terms of Service
            </a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
    </footer>
  );
};

export default Footer;
