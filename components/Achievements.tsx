"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  FiAward,
  FiCode,
  FiTrendingUp,
  FiStar,
  FiUsers,
  FiGithub,
} from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";

const Achievements = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const achievements = [
    {
      icon: SiLeetcode,
      title: "LeetCode Problem Solver",
      description: "Actively solving coding challenges to strengthen algorithmic skills",
      stats: [
        { label: "Problems Solved", value: 50, suffix: "+" },
        { label: "Topics Covered", value: 10, suffix: "+" },
        { label: "Practice Hours", value: 100, suffix: "+" },
      ],
      color: "from-orange-500 to-yellow-500",
    },
    {
      icon: FiCode,
      title: "Web Development Projects",
      description: "Built multiple responsive web applications",
      stats: [
        { label: "Projects Built", value: 10, suffix: "+" },
        { label: "Technologies", value: 8, suffix: "+" },
        { label: "Code Lines", value: 5000, suffix: "+" },
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: FiTrendingUp,
      title: "Academic Excellence",
      description: "Strong academic performance in AI & ML program",
      stats: [
        { label: "Current CGPA", value: 8.7, suffix: "" },
        { label: "Course Progress", value: 30, suffix: "%" },
        { label: "Study Hours", value: 500, suffix: "+" },
      ],
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: FiAward,
      title: "Certifications",
      description: "Professional certifications and courses completed",
      certifications: [
        "Full Stack Web Developer - Udemy (56+ hours)",
        "Intermediate Education - 94.9% (Sri Chaitanya)",
        "Data Structures & Algorithms (In Progress)",
        "React JS Development (Self-Learning)",
      ],
      color: "from-green-500 to-teal-500",
    },
  ];

  return (
    <section id="achievements" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Achievements & <span className="gradient-text">Recognition</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Milestones and accomplishments throughout my journey
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass rounded-2xl border border-blue-400/20 hover:border-blue-400/40 transition-all duration-300 overflow-hidden group"
            >
              {/* Gradient header */}
              <div className={`h-2 bg-gradient-to-r ${achievement.color}`} />

              <div className="p-6 md:p-8">
                {/* Icon and Title */}
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${achievement.color} p-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <div className="w-full h-full rounded-xl bg-slate-900 flex items-center justify-center">
                      <achievement.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-200 mb-2">
                      {achievement.title}
                    </h3>
                    <p className="text-slate-400 text-sm">
                      {achievement.description}
                    </p>
                  </div>
                </div>

                {/* Stats or Certifications */}
                {achievement.stats ? (
                  <div className="grid grid-cols-3 gap-4 mt-6">
                    {achievement.stats.map((stat, statIndex) => (
                      <div
                        key={statIndex}
                        className="text-center p-4 glass rounded-lg border border-blue-400/10"
                      >
                        <AnimatedCounter
                          end={stat.value}
                          suffix={stat.suffix}
                          inView={inView}
                          delay={index * 0.2 + statIndex * 0.1}
                        />
                        <p className="text-xs text-slate-400 mt-2">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-6 space-y-3">
                    {achievement.certifications?.map((cert, certIndex) => (
                      <motion.div
                        key={certIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: index * 0.2 + certIndex * 0.1 }}
                        className="flex items-start gap-3 p-3 glass rounded-lg border border-blue-400/10 hover:border-blue-400/30 transition-all duration-300"
                      >
                        <FiStar className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-300">{cert}</span>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${achievement.color} opacity-20 rounded-full blur-3xl`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="glass rounded-2xl border border-blue-400/20 p-8"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">
            <span className="gradient-text">Notable Mentions</span>
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: FiAward,
                title: "Udemy Certification",
                description: "Full Stack Web Developer",
                color: "text-blue-400",
              },
              {
                icon: FiTrendingUp,
                title: "Academic Performance",
                description: "8.7 CGPA in AI & ML",
                color: "text-purple-400",
              },
              {
                icon: FiCode,
                title: "LeetCode Active",
                description: "50+ Problems Solved",
                color: "text-cyan-400",
              },
              {
                icon: FiStar,
                title: "Intermediate Excellence",
                description: "94.9% in MPC",
                color: "text-green-400",
              },
              {
                icon: FiUsers,
                title: "Project Portfolio",
                description: "10+ Web Applications Built",
                color: "text-yellow-400",
              },
              {
                icon: FiGithub,
                title: "Git & Version Control",
                description: "Proficient in Collaboration",
                color: "text-pink-400",
              },
            ].map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="p-4 glass rounded-xl border border-blue-400/10 hover:border-blue-400/30 transition-all duration-300 group/item"
              >
                <highlight.icon className={`w-8 h-8 ${highlight.color} mb-3 group-hover/item:scale-110 transition-transform duration-300`} />
                <h4 className="font-semibold text-slate-200 mb-1">
                  {highlight.title}
                </h4>
                <p className="text-sm text-slate-400">{highlight.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* LeetCode Profile CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="https://leetcode.com/lahari"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-lg font-semibold text-white hover:scale-105 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/50"
          >
            <SiLeetcode className="w-5 h-5" />
            View LeetCode Profile
          </a>
        </motion.div>
      </div>
    </section>
  );
};

// Animated Counter Component
const AnimatedCounter = ({
  end,
  suffix,
  inView,
  delay,
}: {
  end: number;
  suffix: string;
  inView: boolean;
  delay: number;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const timer = setTimeout(() => {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);

      const counter = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(counter);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(counter);
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [inView, end, delay]);

  return (
    <div className="text-2xl font-bold gradient-text">
      {count.toLocaleString()}
      {suffix}
    </div>
  );
};

export default Achievements;
