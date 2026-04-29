"use client";

import React from 'react';
import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';

const Projects = () => {
  const projects = [
    {
      title: "Nebula SaaS Dashboard",
      description: "A high-performance analytics dashboard for cloud infrastructure monitoring with real-time data visualization.",
      tags: ["Next.js", "TypeScript", "Tailwind", "Recharts"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
      github: "#",
      demo: "#"
    },
    {
      title: "Vortex Crypto App",
      description: "A decentralized exchange platform featuring real-time price tracking, wallet integration, and automated trading bots.",
      tags: ["React", "Web3.js", "Solidity", "Framer Motion"],
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800",
      github: "#",
      demo: "#"
    },
    {
      title: "Ignite E-commerce",
      description: "A premium fashion marketplace with AI-powered personalized recommendations and seamless checkout experience.",
      tags: ["Next.js", "Shopify SDK", "Node.js", "PostgreSQL"],
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800",
      github: "#",
      demo: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
              Featured <span className="gradient-text">Projects.</span>
            </h2>
            <p className="text-gray-400 max-w-xl">
              A selection of my recent work across various industries, focusing on 
              performance, user experience, and modern aesthetics.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="px-6 py-2 border border-white/10 rounded-full text-sm font-bold hover:bg-white/5 transition-all"
          >
            View All Projects
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
