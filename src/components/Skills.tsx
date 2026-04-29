"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, Database, Layout, Server, 
  Smartphone, Terminal, Globe, Cpu 
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: <Layout className="text-primary" />,
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux"]
    },
    {
      title: "Backend",
      icon: <Server className="text-secondary" />,
      skills: ["Node.js", "Express", "Python", "PostgreSQL", "MongoDB", "Redis"]
    },
    {
      title: "DevOps & Tools",
      icon: <Terminal className="text-accent" />,
      skills: ["Docker", "AWS", "Git", "CI/CD", "Vercel", "Linux"]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-white/[0.02]">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-black mb-16 tracking-tight text-center">
          My <span className="gradient-text">Toolkit.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-3xl border border-white/5 hover:border-primary/20 transition-colors group"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {category.icon}
              </div>
              <h3 className="text-2xl font-bold mb-6">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map(skill => (
                  <span 
                    key={skill}
                    className="px-4 py-2 bg-white/5 rounded-xl text-sm font-medium hover:bg-white/10 hover:text-primary transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Icons Background */}
        <div className="flex justify-center mt-20 gap-8 opacity-20 grayscale">
           <Code2 size={40} />
           <Database size={40} />
           <Smartphone size={40} />
           <Globe size={40} />
           <Cpu size={40} />
        </div>
      </div>
    </section>
  );
};

export default Skills;
