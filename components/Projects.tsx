"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiGithub, FiExternalLink, FiChevronDown } from "react-icons/fi";

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [expandedProject, setExpandedProject] = useState<number | null>(null);

  const projects = [
    {
      title: "Food Munch",
      description:
        "A visually appealing static web application showcasing various food items with an engaging and responsive user interface.",
      image: "🍔",
      technologies: ["HTML", "CSS", "Bootstrap"],
      github: "https://github.com/lahari/food-munch",
      demo: "https://lahari-food-munch.netlify.app",
      features: [
        "Responsive design that works across all devices",
        "Interactive navigation bar for easy browsing",
        "Integrated vlogs section for enhanced user experience",
        "Cross-browser compatible with structured layouts",
      ],
      architecture:
        "Static website built with semantic HTML5, styled using CSS3 and Bootstrap framework for responsive grid system and components.",
      challenges:
        "Ensured cross-browser compatibility and implemented responsive design patterns to provide optimal viewing experience across different screen sizes.",
      impact: "Successfully created an engaging food showcase platform with excellent user experience",
    },
    {
      title: "Shopping Web",
      description:
        "A comprehensive e-commerce website displaying various product categories with a user-centric and polished design.",
      image: "🛍️",
      technologies: ["HTML", "CSS", "Bootstrap"],
      github: "https://github.com/lahari/shopping-web",
      demo: "https://lahari-shopping-web.netlify.app",
      features: [
        "Multiple product categories with organized layout",
        "Interactive product showcase and featured sections",
        "Fast loading times for seamless user interaction",
        "Responsive navigation for easy product discovery",
      ],
      architecture:
        "Frontend-focused web application using Bootstrap's grid system and components for responsive layout. Optimized asset loading for performance.",
      challenges:
        "Implemented interactive elements while maintaining fast page load times. Optimized images and structured content for better performance.",
      impact: "Created an intuitive shopping experience with polished UI and smooth navigation",
    },
    {
      title: "Tourism Project",
      description:
        "An attractive tourism website showcasing popular destinations with detailed descriptions, images, and an engaging user experience.",
      image: "✈️",
      technologies: ["HTML", "CSS", "Bootstrap"],
      github: "https://github.com/lahari/tourism-project",
      demo: "https://lahari-tourism.netlify.app",
      features: [
        "Beautiful carousel feature for destination highlights",
        "Image galleries showcasing scenic spots",
        "Mobile-friendly responsive design",
        "Consistent professional design across all pages",
      ],
      architecture:
        "Multi-page website built with HTML5, CSS3, and Bootstrap. Used Bootstrap carousel component and grid system for responsive image galleries.",
      challenges:
        "Maintained consistent design elements across multiple pages while ensuring the site remains lightweight and fast-loading with high-quality images.",
      impact: "Successfully created an engaging travel showcase platform with excellent visual appeal",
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
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="projects" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and passion
            for software engineering
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="space-y-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative glass rounded-2xl border border-blue-400/20 hover:border-blue-400/40 transition-all duration-300 overflow-hidden"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10 p-6 md:p-8">
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Project Icon/Image */}
                  <div className="flex-shrink-0">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-5xl border border-blue-400/30 group-hover:border-blue-400/60 transition-all duration-300"
                    >
                      {project.image}
                    </motion.div>
                  </div>

                  {/* Project Details */}
                  <div className="flex-1">
                    {/* Title and Links */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                      <h3 className="text-2xl font-bold text-slate-200 group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </h3>
                      <div className="flex gap-3">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 glass rounded-lg hover:bg-white/10 transition-all duration-300 group/btn"
                          aria-label="View on GitHub"
                        >
                          <FiGithub className="w-5 h-5 group-hover/btn:text-blue-400 transition-colors" />
                        </a>
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 glass rounded-lg hover:bg-white/10 transition-all duration-300 group/btn"
                          aria-label="View Live Demo"
                        >
                          <FiExternalLink className="w-5 h-5 group-hover/btn:text-purple-400 transition-colors" />
                        </a>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-slate-400 leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 text-sm rounded-full glass border border-blue-400/30 hover:border-blue-400/60 transition-all duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Expand Button */}
                    <button
                      onClick={() =>
                        setExpandedProject(expandedProject === index ? null : index)
                      }
                      className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium group/expand"
                    >
                      <span>
                        {expandedProject === index
                          ? "Show Less"
                          : "View Details"}
                      </span>
                      <motion.div
                        animate={{
                          rotate: expandedProject === index ? 180 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <FiChevronDown className="w-4 h-4" />
                      </motion.div>
                    </button>

                    {/* Expanded Details */}
                    <AnimatePresence>
                      {expandedProject === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="mt-6 space-y-4 pt-6 border-t border-blue-400/20"
                        >
                          {/* Features */}
                          <div>
                            <h4 className="text-lg font-semibold mb-3 text-blue-400">
                              ✨ Key Features
                            </h4>
                            <ul className="space-y-2">
                              {project.features.map((feature, featureIndex) => (
                                <motion.li
                                  key={featureIndex}
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: featureIndex * 0.1 }}
                                  className="flex items-start gap-2 text-slate-400"
                                >
                                  <span className="text-blue-400 mt-1">▹</span>
                                  {feature}
                                </motion.li>
                              ))}
                            </ul>
                          </div>

                          {/* Architecture */}
                          <div>
                            <h4 className="text-lg font-semibold mb-2 text-purple-400">
                              🏗️ Architecture
                            </h4>
                            <p className="text-slate-400">{project.architecture}</p>
                          </div>

                          {/* Challenges */}
                          <div>
                            <h4 className="text-lg font-semibold mb-2 text-cyan-400">
                              💡 Technical Challenges
                            </h4>
                            <p className="text-slate-400">{project.challenges}</p>
                          </div>

                          {/* Impact */}
                          <div className="p-4 glass rounded-lg border border-green-400/20">
                            <h4 className="text-lg font-semibold mb-2 text-green-400">
                              📈 Impact
                            </h4>
                            <p className="text-slate-400">{project.impact}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="absolute top-0 left-0 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View More Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/lahari"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 glass rounded-lg font-semibold border border-blue-400/30 hover:border-blue-400 transition-all duration-300 hover:scale-105 group"
          >
            <FiGithub className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
            View More on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
