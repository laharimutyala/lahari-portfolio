"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiCode, FiCpu, FiTrendingUp, FiTarget } from "react-icons/fi";

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const highlights = [
    {
      icon: FiCode,
      title: "Clean Code Advocate",
      description: "Writing maintainable, scalable, and efficient code",
    },
    {
      icon: FiCpu,
      title: "System Design Enthusiast",
      description: "Passionate about designing robust distributed systems",
    },
    {
      icon: FiTrendingUp,
      title: "Continuous Learner",
      description: "Always exploring new technologies and best practices",
    },
    {
      icon: FiTarget,
      title: "Problem Solver",
      description: "Love tackling complex algorithmic challenges",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="space-y-6"
          >
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-semibold text-slate-200">
                Hey there! 👋
              </h3>
              <p className="text-lg text-slate-400 leading-relaxed">
                I&apos;m Mutyala Lahari Satya Mani Durga, a passionate AI & Machine Learning
                student with a deep love for web development and creating beautiful user experiences.
                My journey in tech began with curiosity and has evolved into a commitment to building
                impactful, responsive web applications.
              </p>
              <p className="text-lg text-slate-400 leading-relaxed">
                I specialize in <span className="text-blue-400 font-semibold">Full-Stack Web Development</span>,
                with hands-on experience in building responsive websites and web applications.
                I&apos;m proficient in{" "}
                <span className="text-purple-400 font-semibold">React JS</span>,{" "}
                <span className="text-cyan-400 font-semibold">JavaScript</span>, and{" "}
                <span className="text-green-400 font-semibold">Python</span>,
                and I love working with modern frameworks like Bootstrap and exploring
                AI/ML technologies.
              </p>
              <p className="text-lg text-slate-400 leading-relaxed">
                Beyond coding, I&apos;m an avid learner with a strong
                foundation in Data Structures and Algorithms. I actively solve
                problems on LeetCode and continuously enhance my skills through
                online courses and certifications.
              </p>
            </motion.div>

            {/* Education Timeline */}
            <motion.div
              variants={itemVariants}
              className="mt-8 p-6 glass rounded-xl border border-blue-400/20 hover:border-blue-400/40 transition-all duration-300"
            >
              <h4 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <span className="text-2xl">🎓</span> Education
              </h4>
              <div className="space-y-2">
                <h5 className="text-lg font-semibold text-slate-200">
                  B.Tech in Artificial Intelligence & Machine Learning
                </h5>
                <p className="text-blue-400 font-medium">
                  Bonam Venkata Chalamaya Institute of Technology & Science
                </p>
                <p className="text-slate-400">2023 - Present</p>
                <p className="text-slate-400">CGPA: 8.7/10 • Amalapuram, Andhra Pradesh</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Highlights Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid sm:grid-cols-2 gap-6"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="p-6 glass rounded-xl border border-blue-400/20 hover:border-blue-400/40 transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-7 h-7 text-blue-400" />
                </div>
                <h4 className="text-lg font-semibold mb-2 text-slate-200">
                  {item.title}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: "Projects Completed", value: "10+" },
            { label: "LeetCode Problems", value: "50+" },
            { label: "Study Hours", value: "500+" },
            { label: "Technologies", value: "10+" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="p-6 glass rounded-xl text-center border border-blue-400/20 hover:border-blue-400/40 transition-all duration-300"
            >
              <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
