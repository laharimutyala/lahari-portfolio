"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  SiJava,
  SiGo,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiSpringboot,
  SiNodedotjs,
  SiReact,
  SiNextdotjs,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiDocker,
  SiKubernetes,
  SiAmazonwebservices,
  SiGooglecloud,
  SiGit,
  SiGithub,
  SiApachekafka,
  SiLinux,
} from "react-icons/si";

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skillCategories = [
    {
      title: "Languages",
      skills: [
        { name: "JavaScript", icon: SiJavascript, level: 85, color: "from-yellow-400 to-yellow-600" },
        { name: "Python", icon: SiPython, level: 80, color: "from-blue-400 to-yellow-400" },
        { name: "C", icon: SiTypescript, level: 75, color: "from-blue-500 to-blue-700" },
      ],
    },
    {
      title: "Frontend & Frameworks",
      skills: [
        { name: "React JS", icon: SiReact, level: 85, color: "from-cyan-400 to-blue-500" },
        { name: "Bootstrap", icon: SiNextdotjs, level: 90, color: "from-purple-600 to-purple-800" },
        { name: "HTML", icon: SiNodedotjs, level: 90, color: "from-orange-500 to-red-500" },
        { name: "CSS", icon: SiSpringboot, level: 88, color: "from-blue-500 to-cyan-500" },
      ],
    },
    {
      title: "Tools & Technologies",
      skills: [
        { name: "Git", icon: SiGit, level: 85, color: "from-orange-500 to-red-500" },
        { name: "VS Code", icon: SiGithub, level: 90, color: "from-blue-600 to-cyan-600" },
        { name: "Postman", icon: SiMongodb, level: 80, color: "from-orange-400 to-orange-600" },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="skills" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Technologies and tools I&apos;ve worked with to build amazing projects
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4" />
        </motion.div>

        <div className="space-y-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: categoryIndex * 0.2, duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold mb-8 text-center">
                <span className="gradient-text">{category.title}</span>
              </h3>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="group relative p-6 glass rounded-xl border border-blue-400/20 hover:border-blue-400/40 transition-all duration-300 overflow-hidden"
                  >
                    {/* Animated background gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

                    <div className="relative z-10">
                      {/* Icon */}
                      <div className="flex items-center justify-between mb-4">
                        <div className={`p-3 rounded-lg bg-gradient-to-br ${skill.color} bg-opacity-20 group-hover:scale-110 transition-transform duration-300`}>
                          <skill.icon className="w-8 h-8 text-white" />
                        </div>
                        <span className="text-2xl font-bold text-slate-500 group-hover:text-slate-400 transition-colors">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Skill Name */}
                      <h4 className="text-lg font-semibold mb-3 text-slate-200">
                        {skill.name}
                      </h4>

                      {/* Progress Bar */}
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{ delay: categoryIndex * 0.2 + index * 0.1, duration: 1 }}
                          className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
                        >
                          <div className="absolute inset-0 bg-white/30 animate-pulse" />
                        </motion.div>
                      </div>
                    </div>

                    {/* Glow effect on hover */}
                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl bg-gradient-to-br ${skill.color}`} />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-16 p-8 glass rounded-2xl border border-blue-400/20"
        >
          <h3 className="text-xl font-bold mb-4 text-center gradient-text">
            Additional Expertise
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "AJAX",
              "Responsive Design",
              "Web Development",
              "Data Structures",
              "Algorithms",
              "Problem Solving",
              "UI/UX Design",
              "Cross-browser Compatibility",
              "Version Control",
              "Debugging",
              "Frontend Optimization",
              "API Integration",
            ].map((skill, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1 + index * 0.05 }}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 glass rounded-full text-sm font-medium border border-blue-400/30 hover:border-blue-400/60 transition-all duration-300 cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
