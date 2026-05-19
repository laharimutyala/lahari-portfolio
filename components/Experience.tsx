"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiBriefcase, FiCalendar, FiMapPin } from "react-icons/fi";

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experiences = [
    {
      title: "Full-Stack Web Development",
      company: "Udemy Certification",
      location: "Online Learning",
      period: "2024",
      type: "Certification",
      description:
        "Completed a comprehensive 56+ hour Full-Stack Web Development bootcamp, mastering modern web technologies and best practices.",
      achievements: [
        "Built multiple real-world projects using HTML, CSS, JavaScript, and React",
        "Learned responsive web design principles and mobile-first development",
        "Gained hands-on experience with Bootstrap framework and modern CSS",
        "Understood web development workflow from design to deployment",
        "Earned certification demonstrating proficiency in full-stack development",
      ],
      technologies: ["HTML", "CSS", "JavaScript", "React", "Bootstrap", "Git"],
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "B.Tech in AI & Machine Learning",
      company: "BVCITS, Amalapuram",
      location: "Andhra Pradesh, India",
      period: "2023 - Present",
      type: "Education",
      description:
        "Pursuing Bachelor's degree in Artificial Intelligence & Machine Learning with strong academic performance and focus on practical skills.",
      achievements: [
        "Maintaining excellent CGPA of 8.7/10 through dedicated learning",
        "Completed multiple web development projects with modern technologies",
        "Actively learning Data Structures & Algorithms for problem-solving",
        "Participating in coding challenges and improving algorithmic thinking",
        "Building strong foundation in AI/ML concepts and programming",
      ],
      technologies: [
        "Python",
        "C",
        "Data Structures",
        "Algorithms",
        "Machine Learning",
        "Web Development",
      ],
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Competitive Programming",
      company: "LeetCode & Online Platforms",
      location: "Self-Learning",
      period: "2023 - Present",
      type: "Skill Development",
      description:
        "Actively solving coding problems to strengthen algorithmic thinking and problem-solving abilities.",
      achievements: [
        "Successfully solved 50+ problems on LeetCode across various difficulty levels",
        "Demonstrated advanced algorithmic skills and logical thinking",
        "Regular practice with Data Structures & Algorithms",
        "Improving problem-solving speed and code optimization skills",
        "Building strong foundation for technical interviews",
      ],
      technologies: ["C", "Python", "DSA", "Problem Solving", "LeetCode"],
      color: "from-green-500 to-teal-500",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="experience" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            My professional journey and contributions to various organizations
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="relative"
          >
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-500 hidden md:block" />

            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative mb-12 md:ml-20"
              >
                {/* Timeline dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : { scale: 0 }}
                  transition={{ delay: index * 0.3, duration: 0.5 }}
                  className="absolute -left-20 top-6 hidden md:block"
                >
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${exp.color} p-0.5`}>
                    <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                      <FiBriefcase className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </motion.div>

                {/* Experience Card */}
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="glass rounded-2xl border border-blue-400/20 hover:border-blue-400/40 transition-all duration-300 overflow-hidden group"
                >
                  {/* Gradient header */}
                  <div className={`h-2 bg-gradient-to-r ${exp.color}`} />

                  <div className="p-6 md:p-8">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-slate-200 mb-2 group-hover:text-blue-400 transition-colors">
                          {exp.title}
                        </h3>
                        <p className={`text-lg font-semibold bg-gradient-to-r ${exp.color} bg-clip-text text-transparent`}>
                          {exp.company}
                        </p>
                      </div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full glass text-sm border border-blue-400/30">
                        {exp.type}
                      </span>
                    </div>

                    {/* Meta info */}
                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-slate-400">
                      <div className="flex items-center gap-2">
                        <FiCalendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FiMapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-slate-400 leading-relaxed mb-6">
                      {exp.description}
                    </p>

                    {/* Achievements */}
                    <div className="mb-6">
                      <h4 className="text-lg font-semibold mb-3 text-slate-200">
                        Key Achievements:
                      </h4>
                      <ul className="space-y-3">
                        {exp.achievements.map((achievement, achIndex) => (
                          <motion.li
                            key={achIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: index * 0.3 + achIndex * 0.1 }}
                            className="flex items-start gap-3 text-slate-400"
                          >
                            <span className={`mt-1 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${exp.color} flex-shrink-0`} />
                            <span>{achievement}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="text-sm font-semibold mb-3 text-slate-300">
                        Technologies Used:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, techIndex) => (
                          <motion.span
                            key={techIndex}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={inView ? { opacity: 1, scale: 1 } : {}}
                            transition={{
                              delay: index * 0.3 + 0.5 + techIndex * 0.05,
                            }}
                            className="px-3 py-1 text-sm rounded-full glass border border-blue-400/20 hover:border-blue-400/60 transition-all duration-300"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Hover glow effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${exp.color} opacity-20 rounded-full blur-3xl`} />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-slate-400 mb-6">
            Want to work together or learn more about my experience?
          </p>
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold text-white hover:scale-105 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/50"
          >
            <FiBriefcase className="w-5 h-5" />
            Download Full Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
