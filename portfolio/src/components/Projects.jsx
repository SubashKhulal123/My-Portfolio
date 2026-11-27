


import { Link } from 'react-router-dom';
import {
  ExternalLink,
  Paintbrush,
  Shirt,
  School,
  Utensils,
  BookOpen,
  Bot,
  FileText,
  Film,
  Users,
  Store,
  Building2,
  Home,
  Brain,
  Headphones,
  Zap,
  ClipboardList,
  Gamepad2,
  Plane,
} from 'lucide-react';
import artGallery1 from '../assets/projects/art-gallery1.png';
import babyWholesale2 from '../assets/projects/baby-wholesale2.png';
import edutek1 from '../assets/projects/edutek1.png';
import foodDelivery1 from '../assets/projects/food-delivery1.png';
import elearning1 from '../assets/projects/e-learning1.png';
import abacus from '../assets/projects/abacus.png';
import Ailearning from '../assets/projects/Ai learning.png';
import Airesume from '../assets/projects/Ai resume.png';
import Cine from '../assets/projects/Cine.png';
import Collab from '../assets/projects/collab.png';
import Dukaan from '../assets/projects/Dukaan.png';
import Erp from '../assets/projects/erp.png';
import Estatex from '../assets/projects/estatex.png';
import KnowledgeOS from '../assets/projects/kos.png';
import Prosupport from '../assets/projects/Pro.png';
import Splitsecond from '../assets/projects/split.png';
import Teamtaskhub from '../assets/projects/Task.png';
import Tictactoe from '../assets/projects/Tictactoe.png';
import Tourapp from '../assets/projects/Tour.png';


export default function Projects() {
  const projects = [
    {
      id: 'art-gallery',
      title: 'Online Art Gallery',
      subtitle: '(Final Year Project)',
      description: 'An e-commerce platform for art sales with payment integration.',
      tech: ['HTML/CSS', 'JavaScript', 'Node.js', 'MongoDB', 'Khalti'],
      link: 'https://github.com/SubashKhulal123/Online-Art-Gallery-FYP',
      image: artGallery1,
      icon: Paintbrush,
    },
    {
      id: 'baby-wholesale',
      title: 'Baby Wholesale Nepal',
      subtitle: '(Clothing Store)',
      description: 'Full-stack clothing store app with WhatsApp notifications.',
      tech: ['React', 'Tailwind', 'Node.js', 'MongoDB', 'Twilio'],
      link: 'https://github.com/SubashKhulal123/stockmanagement-new',
      image: babyWholesale2,
      icon: Shirt,
    },
    {
      id: 'edutek',
      title: 'Edutek College',
      description: 'Educational institution website with backend management.',
      tech: ['HTML/CSS', 'JavaScript', 'Node.js', 'MongoDB'],
      link: 'https://github.com/SubashKhulal123/Edutek-College',
      image: edutek1,
      icon: School,
    },
    {
      id: 'food-delivery',
      title: 'Food Delivery App',
      description: 'Delivery platform with multiple payment options.',
      tech: ['React', 'Node.js', 'MongoDB', 'eSewa', 'Khalti', 'Stripe'],
      link: 'https://github.com/SubashKhulal123/Food-Delivery-App',
      image: foodDelivery1,
      icon: Utensils,
    },
    {
      id: 'e-learning platform',
      title: 'E-learning Platform',
      description: 'Responsive platform with multiple features.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      link: 'https://github.com/SubashKhulal123/E-Learning-platform',
      image: elearning1,
      icon: BookOpen,
    },
    {
      id: 'abacus',
      title: 'Abacus Digital Agency',
      description: 'Modern digital agency website with portfolio and services.',
      tech: ['React', 'Tailwind', 'Node.js', 'Framer Motion'],
      link: 'https://github.com/SubashKhulal123/Abacus-Digital-Agency',
      image: abacus,
      icon: Store,
    },
    {
      id: 'ai-learning',
      title: 'AI Learning Assistant',
      description: 'AI-powered learning assistant for instant answers and quizzes.',
      tech: ['React', 'Node.js', 'OpenAI API', 'MongoDB', 'Tailwind'],
      link: 'https://github.com/SubashKhulal123/AI-Learning-Assistant-App',
      image: Ailearning,
      icon: Bot,
    },
    {
      id: 'ai-resume',
      title: 'AI Resume Builder',
      description: 'Smart resume builder with AI summaries and PDF export.',
      tech: ['React', 'Node.js', 'OpenAI API', 'MongoDB', 'PDF'],
      link: 'https://github.com/SubashKhulal123/AI-Resume-Builder',
      image: Airesume,
      icon: FileText,
    },
    {
      id: 'cineverse',
      title: 'CineVerse',
      description: 'Movie discovery platform with trailers and watchlists.',
      tech: ['React', 'TMDB API', 'Tailwind', 'Node.js'],
      link: 'https://github.com/SubashKhulal123/Cineverse',
      image: Cine,
      icon: Film,
    },
    {
      id: 'collab-hub',
      title: 'Collab Hub',
      description: 'Real-time team collaboration with chat and shared boards.',
      tech: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Tailwind'],
      link: 'https://github.com/SubashKhulal123/Collabhub',
      image: Collab,
      icon: Users,
    },
    {
      id: 'dukaan-pilot-ai',
      title: 'Dukaan Pilot AI',
      description: 'AI business assistant for shop owners with inventory and insights.',
      tech: ['React', 'Node.js', 'MongoDB', 'OpenAI API', 'Chart.js'],
      link: 'https://github.com/SubashKhulal123/Dukaan-Pilot-Al',
      image: Dukaan,
      icon: Store,
    },
    {
      id: 'erp',
      title: 'ERP Pro Max',
      description: 'ERP system with HR, inventory, finance, and reporting modules.',
      tech: ['React', 'Node.js', 'MongoDB', 'Express', 'Chart.js'],
      link: 'https://github.com/SubashKhulal123/ERP-System',
      image: Erp,
      icon: Building2,
    },
    {
      id: 'estatex',
      title: 'Estatex',
      description: 'Real estate listing platform with search and agent contact.',
      tech: ['React', 'Node.js', 'MongoDB', 'Cloudinary', 'Tailwind'],
      link: 'https://github.com/SubashKhulal123/Estatex-Pro',
      image: Estatex,
      icon: Home,
    },
    {
      id: 'knowledge',
      title: 'Knowledge OS',
      description: 'Personal knowledge management with notes, tags, and search.',
      tech: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
      link: 'https://github.com/SubashKhulal123/Knowledge-OS',
      image: KnowledgeOS,
      icon: Brain,
    },
    {
      id: 'prosupport',
      title: 'Pro Support',
      description: 'Customer support ticketing with live chat and knowledge base.',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Tailwind'],
      link: 'https://github.com/SubashKhulal123/ProSupport',
      image: Prosupport,
      icon: Headphones,
    },
    {
      id: 'splitsecond',
      title: 'Splitsecond',
      description: 'Fast-paced quiz and reaction game with leaderboards.',
      tech: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
      link: 'https://github.com/SubashKhulal123/Splitsecond',
      image: Splitsecond,
      icon: Zap,
    },
    {
      id: 'teamtaskhub',
      title: 'Team Task Hub',
      description: 'Kanban-style team task manager with deadlines and progress.',
      tech: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
      link: 'https://github.com/SubashKhulal123/Team-Task-Hub',
      image: Teamtaskhub,
      icon: ClipboardList,
    },
    {
      id: 'tictactoe',
      title: 'Tic Tac Toe',
      description: 'Classic Tic Tac Toe with AI opponent and score tracking.',
      tech: ['React', 'Tailwind', 'Framer Motion'],
      link: 'https://github.com/SubashKhulal123/Tic-tac-toe',
      image: Tictactoe,
      icon: Gamepad2,
    },
    {
      id: 'tour',
      title: 'Tour App',
      description: 'Travel booking platform with tour packages and Stripe payment.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind'],
      link: 'https://github.com/SubashKhulal123/Tour-App',
      image: Tourapp,
      icon: Plane,
    },
    
  ];

  return (
    <section id="projects" className="py-12 md:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-8 md:mb-10 lg:mb-12 text-center">
          My Projects
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {projects.map((proj) => {
            const Icon = proj.icon;
            return (
              <Link
                key={proj.id}
                to={`/project/${proj.id}`}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-200 block overflow-hidden"
              >
                <div className="h-48 md:h-56 overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 md:p-6">
                  <div className="flex items-start mb-3">
                    <Icon className="w-5 h-5 md:w-6 md:h-6 mr-2 mt-1 text-indigo-600 flex-shrink-0" />
                    <div>
                      <h3 className="text-lg md:text-xl font-semibold text-gray-900">
                        {proj.title}
                      </h3>
                      {proj.subtitle && (
                        <p className="text-sm text-gray-500">{proj.subtitle}</p>
                      )}
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm md:text-base mb-4 line-clamp-2">
                    {proj.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 md:gap-2 mb-4">
                    {proj.tech.map((tech, idx) => (
                      <span
                        key={idx}
                        className="inline-block bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center text-sm md:text-base transition-colors duration-200"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink className="w-4 h-4 mr-1" />
                      GitHub
                    </a>
                    <span className="bg-indigo-600 text-white px-3 py-1.5 md:px-4 md:py-2 rounded-full text-sm font-medium">
                      View Details
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}