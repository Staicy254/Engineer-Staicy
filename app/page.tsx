"use client"

import { useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Mail, ExternalLink, Menu, X } from "lucide-react"

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const scaleOnHover = {
  whileHover: { scale: 1.05 },
  whileTap: { scale: 0.95 },
}

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])

  const skills = [
    "React",
    "TypeScript",
    "Next.js",
    "Tailwind CSS",
    "Framer",
    "Framer Motion",
    "Node.js",
    "GraphQL",
    "MongoDB",
    "HTML5",
    "CSS3",
    "JavaScript",
    "APIs",
    "WordPress",
  ]

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with React, Node.js, and Stripe integration",
      image: "/modern-ecommerce-interface.png",
      github: "https://github.com",
      demo: "https://demo.com",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
    },
    {
      title: "Task Management App",
      description: "Collaborative task management tool with real-time updates and team features",
      image: "/clean-task-management-dashboard.jpg",
      github: "https://github.com",
      demo: "https://demo.com",
      tech: ["Next.js", "TypeScript", "PostgreSQL", "Socket.io"],
    },
    {
      title: "Weather Dashboard",
      description: "Interactive weather dashboard with data visualization and forecasting",
      image: "/weather-dashboard.png",
      github: "https://github.com",
      demo: "https://demo.com",
      tech: ["React", "D3.js", "OpenWeather API", "Tailwind CSS"],
    },
  ]

  const experience = [
    {
      company: "SALIX Data",
      role: "Independent Contractor",
      period: "MAY 2025 - JUNE 2025",
      achievements: [
        "Collaborated with distributed teams under Agile methodologies.",
        "Involved in project lifecycle management while ensuring delivery timelines were met. ",
        "Maintained strict confidentiality in line with client agreements",
      ],
    },
    {
      company: "ProsperMinds Ltd.",
      role: "Frontend Software Engineer | Tech Lead",
      period: "MAR 2024 - MAR 2025",
      achievements: [
        "Led and implemented the complete design and development of the ProsperMinds platform, enhancing user experience for both instructors and learners.",
        "Designed user-centric interfaces for mobile and web using Figma, ensuring accessibility, responsiveness, and engagement across devices.",
        "Structured and developed intuitive layouts for various study programs, making content delivery more seamless and student-friendly.",
        "Conducted sales and marketing campaigns across LinkedIn, Facebook, and Instagram, which improved brand awareness and increased course sign-ups.",
        "Managed basic accounting tasks including expenditure tracking, and utilized Targit ERP system for financial and operational reporting.",
        "Collaborated cross-functionally with content creators, educators, and developers to ensure alignment with project goals and delivery timelines.",
      ],
    },
    {
      company: "Invisible Technologies",
      role: "Full Stack Developer",
      period: "MAY 2024 - OCT 2024",
      achievements: [
        "Supported the development of internal tools and client-facing platforms, improving performance and usability.",
        "Collaborated with distributed teams across multiple time zones, applying Agile practices for sprint planning and delivery.",
      ],
    },
     {
      company: "Zendawa Africa",
      role: "Frontend Software Developer",
      period: "APR 2024 - JULY 2024",
      achievements: [
        "Built and maintained scalable web applications using React, HTML5, CSS3, JavaScript, and APIs.",
        "Supported analytics integration and ensured smooth data flows between websites and reporting platforms.",
        "Improved website performance, achieving Core Web Vitals targets, and enhanced accessibility compliance.",
      ],
    },
     {
      company: "Oasis Infobyte",
      role: "Frontend Developer Intern",
      period: "FEB 2024 - FEB 2024",
      achievements: [
        "Contributed to frontend development across multiple projects.",
        "Did various projects using HTML5, CSS3, and JavaScript.",
        "Gained experience in Agile collaboration and cross-functional teamwork.",
      ],
    },
     {
      company: "Pivot Networks",
      role: "Frontend Developer Intern",
      period: "JULY 2024 - DEC 2024",
      achievements: [
        "Assisted in the development and maintenance of web applications under senior developer guidance.",
        "Gained hands-on experience with HTML, CSS, JavaScript, and MySQL in real-world projects.",
        "Supported bug fixes, testing, and feature enhancements, contributing to stable product releases.",
        "Learned best practices in version control (Git) and Agile collaboration.",
        "Provided technical support for internal systems and helped troubleshoot client-facing issues.",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="font-bold text-xl"
            >
              Otambo Library
            </motion.div>

            {/* Desktop Navigation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="hidden md:flex space-x-8"
            >
              {["Home", "About", "Projects", "Experience", "Contact"].map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                  whileHover={{ y: -2 }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  {item}
                </motion.a>
              ))}
            </motion.div>

            {/* Mobile Navigation Toggle */}
            <motion.button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <motion.div animate={{ rotate: isMenuOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.div>
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{
            opacity: isMenuOpen ? 1 : 0,
            height: isMenuOpen ? "auto" : 0,
          }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-background border-b border-border overflow-hidden"
        >
          <motion.div variants={staggerContainer} animate="animate" className="px-4 py-2 space-y-2">
            {["Home", "About", "Projects", "Experience", "Contact"].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block py-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
                variants={fadeInUp}
                whileHover={{ x: 10 }}
              >
                {item}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: backgroundY }} className="absolute inset-0 z-0">
          <img
            src="/Coding in Shadows.png"
            alt="Hero background"
            className="w-full h-full object-cover"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 bg-black/60"
          />
        </motion.div>

        <motion.div style={{ y }} className="relative z-10 text-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-bold mb-4 text-balance"
          >
            Jean Otambo
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-2xl mb-6 text-muted-foreground"
          >
            Frontend Software Engineer
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-pretty"
          >
            Crafting exceptional digital experiences with modern web technologies
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div {...scaleOnHover}>
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <a href="#projects">View Projects</a>
              </Button>
            </motion.div>
            <motion.div {...scaleOnHover}>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-black bg-transparent"
              >
                <a href="#contact">Contact Me</a>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="w-6 h-10 border-2 border-white rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              className="w-1 h-3 bg-white rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              About Me
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty"
            >
              I'm a passionate Frontend Software Engineer with 1+ years of experience creating beautiful, functional,
              and user-friendly web applications. I specialize in React, TypeScript, and modern web technologies.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50, rotateY: -15 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
            >
              <img src="/assets/profile.jpg" alt="Profile" className="w-full max-w-md mx-auto rounded-lg grayscale" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
                className="text-2xl font-bold mb-6"
              >
                Skills & Technologies
              </motion.h3>
              <motion.div
                variants={staggerContainer}
                whileInView="animate"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2 mb-8"
              >
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    variants={{
                      initial: { opacity: 0, scale: 0 },
                      animate: { opacity: 1, scale: 1 },
                    }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Badge variant="secondary" className="text-sm cursor-pointer">
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
                className="text-muted-foreground leading-relaxed"
              >
                When I'm not coding, you can find me exploring new technologies, contributing to open-source projects,
                or sharing knowledge with the developer community. I believe in writing clean, maintainable code and
                creating exceptional user experiences.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Featured Projects
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg text-muted-foreground max-w-3xl mx-auto"
            >
              Here are some of my recent projects that showcase my skills and experience
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                variants={{
                  initial: { opacity: 0, y: 50, rotateX: -15 },
                  animate: { opacity: 1, y: 0, rotateX: 0 },
                }}
                whileHover={{
                  y: -10,
                  rotateX: 5,
                  transition: { duration: 0.3 },
                }}
                viewport={{ once: true }}
              >
                <Card className="group hover:shadow-2xl transition-all duration-500 overflow-hidden h-full">
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-48 object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    />
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-black/60 flex items-center justify-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 1 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                        className="flex gap-4"
                      >
                        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                          <Button asChild size="sm" variant="secondary">
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                              <Github className="w-4 h-4 mr-2" />
                              Code
                            </a>
                          </Button>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                          <Button asChild size="sm" className="bg-accent hover:bg-accent/90">
                            <a href={project.demo} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              Demo
                            </a>
                          </Button>
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  </div>
                  <CardHeader>
                    <CardTitle>{project.title}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <motion.div
                          key={tech}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: techIndex * 0.05 }}
                          whileHover={{ scale: 1.1 }}
                        >
                          <Badge variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Experience
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg text-muted-foreground"
            >
              My professional journey and key achievements
            </motion.p>
          </motion.div>

          <div className="space-y-8">
            {experience.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, rotateY: index % 2 === 0 ? -10 : 10 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.02,
                  rotateY: index % 2 === 0 ? 2 : -2,
                  transition: { duration: 0.3 },
                }}
              >
                <Card className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div>
                        <CardTitle className="text-xl">{exp.role}</CardTitle>
                        <CardDescription className="text-lg font-medium text-foreground">{exp.company}</CardDescription>
                      </div>
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <Badge variant="secondary" className="mt-2 md:mt-0 w-fit">
                          {exp.period}
                        </Badge>
                      </motion.div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <motion.ul
                      variants={staggerContainer}
                      whileInView="animate"
                      viewport={{ once: true }}
                      className="space-y-2"
                    >
                      {exp.achievements.map((achievement, i) => (
                        <motion.li
                          key={i}
                          variants={{
                            initial: { opacity: 0, x: -20 },
                            animate: { opacity: 1, x: 0 },
                          }}
                          className="flex items-start"
                        >
                          <motion.span
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            transition={{ delay: 0.5 + i * 0.1 }}
                            viewport={{ once: true }}
                            className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"
                          />
                          <span className="text-muted-foreground">{achievement}</span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Get In Touch
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg text-muted-foreground"
            >
              Let's discuss your next project or opportunity
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
                className="text-2xl font-bold mb-6"
              >
                Contact Information
              </motion.h3>
              <motion.div
                variants={staggerContainer}
                whileInView="animate"
                viewport={{ once: true }}
                className="space-y-4"
              >
                {[
                  { icon: Mail, text: "jeanstaicy21@gmail.com", href: "mailto:jeanstaicy21@gmail.com" },
                  { icon: Github, text: "github.com/Staicy254", href: "https://github.com/Staicy254" },
                  { icon: Linkedin, text: "linkedin.com/in/jean-otambo", href: "https://www.linkedin.com/in/jean-otambo-6342952a7/" },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    variants={{
                      initial: { opacity: 0, x: -20 },
                      animate: { opacity: 1, x: 0 },
                    }}
                    whileHover={{ x: 10, scale: 1.02 }}
                    className="flex items-center group cursor-pointer"
                  >
                    <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                      <item.icon className="w-5 h-5 mr-3 text-accent group-hover:text-accent/80 transition-colors" />
                    </motion.div>
                    <a href={item.href} className="hover:text-accent transition-colors">
                      {item.text}
                    </a>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div whileHover={{ scale: 1.02, rotateY: 5 }} transition={{ duration: 0.3 }}>
                <Card>
                  <CardHeader>
                    <CardTitle>Send a Message</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <motion.form
                      variants={staggerContainer}
                      whileInView="animate"
                      viewport={{ once: true }}
                      className="space-y-4"
                    >
                      <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-4">
                        <motion.div whileFocus={{ scale: 1.02 }}>
                          <Input placeholder="First Name" />
                        </motion.div>
                        <motion.div whileFocus={{ scale: 1.02 }}>
                          <Input placeholder="Last Name" />
                        </motion.div>
                      </motion.div>
                      <motion.div variants={fadeInUp} whileFocus={{ scale: 1.02 }}>
                        <Input type="email" placeholder="Email Address" />
                      </motion.div>
                      <motion.div variants={fadeInUp} whileFocus={{ scale: 1.02 }}>
                        <Input placeholder="Subject" />
                      </motion.div>
                      <motion.div variants={fadeInUp} whileFocus={{ scale: 1.02 }}>
                        <Textarea placeholder="Your Message" rows={4} />
                      </motion.div>
                      <motion.div variants={fadeInUp} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                          Send Message
                        </Button>
                      </motion.div>
                    </motion.form>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="py-8 px-4 border-t border-border"
      >
        <div className="max-w-6xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-muted-foreground"
          >
            © 2025 Otambo Library. Built with React, Next.js, and Tailwind CSS.
          </motion.p>
        </div>
      </motion.footer>
    </div>
  )
}
