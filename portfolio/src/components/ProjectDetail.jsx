

import { useParams, Link } from 'react-router-dom';
import { Paintbrush, Shirt, School, Utensils, ArrowLeft, ExternalLink, BookOpen, Bot, FileText, Film, Users, Store, Building2, Home, Brain, Headphones, Zap, ClipboardList, Gamepad2, Plane,} from 'lucide-react';
import artGallery1 from '../assets/projects/art-gallery1.png';
import artGallery2 from '../assets/projects/art-gallery2.png';
import artGallery3 from '../assets/projects/art-gallery3.png';
import artGallery4 from '../assets/projects/art-gallery4.png';
import artGallery5 from '../assets/projects/art-gallery5.png';
import babyWholesale1 from '../assets/projects/baby-wholesale1.png';
import babyWholesale2 from '../assets/projects/baby-wholesale2.png';
import babyWholesale3 from '../assets/projects/baby-wholesale3.png';
import babyWholesale4 from '../assets/projects/baby-wholesale4.png';
import babyWholesale5 from '../assets/projects/baby-wholesale5.png';
import edutek1 from '../assets/projects/edutek1.png';
import edutek2 from '../assets/projects/edutek2.png';
import edutek3 from '../assets/projects/edutek3.png';
import edutek4 from '../assets/projects/edutek4.png';
import edutek5 from '../assets/projects/edutek5.png';
import foodDelivery1 from '../assets/projects/food-delivery1.png';
import foodDelivery2 from '../assets/projects/food-delivery2.png';
import foodDelivery6 from '../assets/projects/food-delivery6.png';
import foodDelivery4 from '../assets/projects/food-delivery4.png';
import foodDelivery5 from '../assets/projects/food-delivery5.png';
import elearning1 from '../assets/projects/e-learning1.png';
import elearning2 from '../assets/projects/e-learning2.png';
import elearning3 from '../assets/projects/e-learning3.png';
import elearning4 from '../assets/projects/e-learning4.png';
import elearning5 from '../assets/projects/e-learning5.png';
import abacus from '../assets/projects/abacus.png';
import abacus2 from '../assets/projects/abacus2.png';
import abacus3 from '../assets/projects/abacus3.png';
import abacus4 from '../assets/projects/abacus4.png';
import abacus5 from '../assets/projects/abacus5.png';
import Ailearning from '../assets/projects/Ai learning.png';
import Ailearning2 from '../assets/projects/Ai learning 2.png';
import Ailearning3 from '../assets/projects/Ai learning 3.png';
import Ailearning4 from '../assets/projects/Ai learning 4.png';
import Ailearning5 from '../assets/projects/Ai learning 5.png';
import Airesume from '../assets/projects/Ai resume.png';
import Airesume2 from '../assets/projects/Ai resume 2.png';
import Airesume3 from '../assets/projects/Ai resume 3.png';
import Airesume4 from '../assets/projects/Ai resume 4.png';
import Airesume5 from '../assets/projects/Ai resume 5.png';
import Cine from '../assets/projects/Cine.png';
import Cine2 from '../assets/projects/Cine 2.png';
import Cine3 from '../assets/projects/Cine 3.png';
import Cine4 from '../assets/projects/Cine 4.png';
import Cine5 from '../assets/projects/Cine 5.png';
import Collab from '../assets/projects/collab.png';
import Collab2 from '../assets/projects/collab 2.png';
import Collab3 from '../assets/projects/collab 3.png';
import Collab4 from '../assets/projects/collab 4.png';
// import Collab5 from '../assets/projects/collab 5.png';
import Dukaan from '../assets/projects/Dukaan.png';
import Dukaan2 from '../assets/projects/Dukaan 2.png';
import Dukaan3 from '../assets/projects/Dukaan 4.png';
import Dukaan4 from '../assets/projects/Dukaan 5.png';
import Dukaan5 from '../assets/projects/Dukaan 6.png';
import Erp from '../assets/projects/erp.png';
import Erp2 from '../assets/projects/erp2.png';
import Erp3 from '../assets/projects/erp3.png';
import Erp4 from '../assets/projects/erp4.png';
import Erp5 from '../assets/projects/erp5.png';
import Estatex from '../assets/projects/estatex.png';
import Estatex2 from '../assets/projects/estatex2.png';
import Estatex3 from '../assets/projects/estatex3.png';
import Estatex4 from '../assets/projects/estatex4.png';
import Estatex5 from '../assets/projects/estatex5.png';
import KnowledgeOS from '../assets/projects/kos.png';
import KnowledgeOS2 from '../assets/projects/kos2.png';
import KnowledgeOS3 from '../assets/projects/kos3.png';
import KnowledgeOS4 from '../assets/projects/kos 4.png';
import KnowledgeOS5 from '../assets/projects/kos 5.png';
import Prosupport from '../assets/projects/pro.png';
import Prosupport2 from '../assets/projects/pro 2.png';
import Prosupport3 from '../assets/projects/pro 3.png';
import Prosupport4 from '../assets/projects/pro 4.png';
import Prosupport5 from '../assets/projects/pro 5.png';
import Splitsecond from '../assets/projects/split.png';
import Splitsecond2 from '../assets/projects/split 2.png';
import Splitsecond3 from '../assets/projects/split 3.png';
import Splitsecond4 from '../assets/projects/split 4.png';
import Splitsecond5 from '../assets/projects/split 5.png';
import Teamtaskhub from '../assets/projects/Task.png';
import Teamtaskhub2 from '../assets/projects/Task 2.png';
import Teamtaskhub3 from '../assets/projects/Task 3.png';
import Teamtaskhub4 from '../assets/projects/Task 4.png';
import Teamtaskhub5 from '../assets/projects/Task 5.png';
import Tictactoe from '../assets/projects/Tictactoe.png';
import Tictactoe2 from '../assets/projects/Tictactoe2.png';
import Tictactoe3 from '../assets/projects/Tictactoe3.png';
import Tictactoe4 from '../assets/projects/Tictactoe4.png';
import Tictactoe5 from '../assets/projects/Tictactoe5.png';
import Tourapp from '../assets/projects/Tour.png';
import Tourapp2 from '../assets/projects/Tour 2.png';
import Tourapp3 from '../assets/projects/Tour 3.png';
import Tourapp4 from '../assets/projects/Tour 4.png';
import Tourapp5 from '../assets/projects/Tour 5.png';

export default function ProjectDetail() {
  const { id } = useParams();

  const projects = [
    {
      id: 'art-gallery',
      title: 'Online Art Gallery (Final Year Project)',
      description: 'An e-commerce platform for art sales with secure payment integration using Khalti. The platform allows artists to showcase and sell their work, with features like user authentication, artwork browsing, and a shopping cart.',
      tech: ['HTML/CSS', 'JavaScript', 'Node.js', 'MongoDB', 'Khalti Payment'],
      link: 'https://github.com/SubashKhulal123/Online-Art-Gallery-FYP',
      images: [artGallery1, artGallery2, artGallery3, artGallery4, artGallery5],
      icon: Paintbrush,
      features: [
        'User registration and login with JWT authentication.',
        'Artwork gallery with filtering by category and artist.',
        'Secure payment processing via Khalti.',
        'Responsive design for mobile and desktop.',
        'Admin dashboard for managing listings.',
      ],
      challenges: 'Integrating Khalti payment gateway securely and handling asynchronous API calls for real-time updates.',
      outcomes: 'Successfully deployed a fully functional e-commerce platform, used by local artists in Nepal to sell their work online.',
    },
    {
      id: 'baby-wholesale',
      title: 'Baby Wholesale Nepal (Clothing Store)',
      description: 'A full-stack e-commerce app for a clothing store in Itahari Janta Galli, featuring WhatsApp notifications via Twilio. The app supports product browsing, cart management, and order tracking.',
      tech: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Twilio'],
      link: 'https://github.com/SubashKhulal123/stockmanagement-new',
      images: [babyWholesale2, babyWholesale1, babyWholesale3, babyWholesale4, babyWholesale5],
      icon: Shirt,
      features: [
        'Product catalog with search and filter options.',
        'Real-time WhatsApp notifications for order updates.',
        'Secure user authentication and profile management.',
        'Responsive UI built with React and Tailwind CSS.',
        'Admin panel for inventory management.',
      ],
      challenges: 'Implementing Twilio for reliable WhatsApp notifications and optimizing performance for large product catalogs.',
      outcomes: 'Improved customer engagement through automated notifications, leading to a 20% increase in repeat purchases.',
    },
    {
      id: 'edutek',
      title: 'Edutek College',
      description: 'A website for an educational institution in Itahari, with backend management for courses and student data. The platform provides information about programs, faculty, and admissions.',
      tech: ['HTML/CSS', 'JavaScript', 'Node.js', 'MongoDB'],
      link: 'https://github.com/SubashKhulal123/Edutek-College',
      images: [edutek1, edutek2, edutek3, edutek4, edutek5],
      icon: School,
      features: [
        'Course catalog with detailed descriptions.',
        'Admin dashboard for updating content.',
        'Responsive design for accessibility.',
        'Contact form for inquiries.',
        'SEO optimization for better visibility.',
      ],
      challenges: 'Ensuring fast load times for content-heavy pages and secure data management for student records.',
      outcomes: 'Increased online inquiries by 30% due to improved user experience and SEO.',
    },
    {
      id: 'food-delivery',
      title: 'Food Delivery App',
      description: 'A delivery platform with multiple payment options (eSewa, Khalti, Stripe) and real-time order tracking. Built for the Nepali market, it supports local restaurants and fast delivery.',
      tech: ['React', 'Node.js', 'MongoDB', 'eSewa', 'Khalti', 'Stripe'],
      link: 'https://github.com/SubashKhulal123/Food-Delivery-App',
      images: [foodDelivery1, foodDelivery2, foodDelivery6, foodDelivery4, foodDelivery5],
      icon: Utensils,
      features: [
        'Real-time order tracking with WebSocket integration.',
        'Multiple payment gateways (eSewa, Khalti, Stripe).',
        'Restaurant and menu management system.',
        'User-friendly interface with React.',
        'Push notifications for order updates.',
      ],
      challenges: 'Integrating multiple payment gateways and ensuring real-time updates without performance degradation.',
      outcomes: 'Scaled to support 10+ local restaurants, with a 25% increase in user retention due to reliable payments and tracking.',
    },
    {
      id: 'e-learning platform',
      title: 'E-Learning Platform',
      description: 'A responsive E-Learning platform with multiple features, allowing users to access courses, track progress, and interact with content seamlessly.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      link: 'https://github.com/SubashKhulal123/E-Learning-platform',
      images: [elearning1, elearning2, elearning3, elearning4, elearning5],
      icon: BookOpen,
      features: [
        'User authentication and personalized dashboards.',
        'Course enrollment and progress tracking.',
        'Interactive quizzes and video content integration.',
        'Payment integration for premium courses via Stripe.',
        'Responsive design for mobile and desktop access.',
      ],
      challenges: 'Ensuring smooth video streaming and secure payment handling for course purchases.',
      outcomes: 'Enabled users to complete courses efficiently, resulting in high engagement and positive feedback from learners.',
    },
    {
      id: 'abacus',
      title: 'Abacus Digital Agency',
      description: 'A modern digital agency website built to showcase services, portfolio, and client testimonials. The platform provides a professional online presence with smooth animations and a contact system for lead generation.',
      tech: ['React', 'Tailwind CSS', 'Node.js', 'Framer Motion'],
      link: 'https://github.com/SubashKhulal123/Abacus-Digital-Agency',
      images: [abacus, abacus2, abacus3, abacus4, abacus5],
      icon: Store,
      features: [
        'Service showcase with animated sections.',
        'Portfolio gallery with category filtering.',
        'Client testimonials and case studies.',
        'Contact form with email integration.',
        'Fully responsive and SEO-friendly design.',
      ],
      challenges: 'Creating smooth scroll animations without affecting page performance and ensuring cross-browser compatibility.',
      outcomes: 'Delivered a professional agency website that improved client acquisition and brand credibility.',
    },
    {
      id: 'ai-learning',
      title: 'AI Learning Assistant',
      description: 'An AI-powered learning assistant that helps students get instant answers, generate study notes, and practice quizzes. Built with a conversational interface and personalized learning paths.',
      tech: ['React', 'Node.js', 'OpenAI API', 'MongoDB', 'Tailwind CSS'],
      link: 'https://github.com/SubashKhulal123/AI-Learning-Assistant-App',
      images: [Ailearning, Ailearning2, Ailearning3, Ailearning4, Ailearning5],
      icon: Bot,
      features: [
        'AI chat interface for instant doubt solving.',
        'Automatic study note generation from topics.',
        'Personalized quiz generation with scoring.',
        'Learning history and progress tracking.',
        'Dark/light theme toggle and responsive UI.',
      ],
      challenges: 'Handling API rate limits and optimizing prompt engineering to get accurate, context-aware educational responses.',
      outcomes: 'Reduced student study time by providing instant, accurate explanations and personalized practice materials.',
    },
    {
      id: 'ai-resume',
      title: 'AI Resume Builder',
      description: 'A smart resume builder that uses AI to generate professional summaries, suggest skills, and format resumes. Users can create, edit, and download polished resumes in multiple templates.',
      tech: ['React', 'Node.js', 'OpenAI API', 'MongoDB', 'PDF Generation'],
      link: 'https://github.com/SubashKhulal123/AI-Resume-Builder',
      images: [Airesume, Airesume2, Airesume3, Airesume4, Airesume5],
      icon: FileText,
      features: [
        'AI-generated professional summaries and bullet points.',
        'Multiple resume templates with live preview.',
        'PDF export and print-ready formatting.',
        'User accounts to save and edit resumes.',
        'Skill suggestion engine based on job role.',
      ],
      challenges: 'Ensuring PDF formatting stays consistent across templates and handling AI-generated content quality.',
      outcomes: 'Helped users create professional resumes in minutes, significantly reducing resume-building time.',
    },
    {
      id: 'cineverse',
      title: 'CineVerse',
      description: 'A movie discovery and streaming info platform where users can browse films, view ratings, trailers, and build watchlists. Integrates with TMDB API for real-time movie data.',
      tech: ['React', 'TMDB API', 'Tailwind CSS', 'Node.js'],
      link: 'https://github.com/SubashKhulal123/Cineverse',
      images: [Cine, Cine2, Cine3, Cine4, Cine5],
      icon: Film,
      features: [
        'Browse trending, popular, and top-rated movies.',
        'Search with real-time results and filters.',
        'Movie detail pages with trailers and cast.',
        'Personal watchlist with local storage.',
        'Responsive dark-themed cinematic UI.',
      ],
      challenges: 'Handling large API response data efficiently and implementing smooth infinite scroll for movie lists.',
      outcomes: 'Created an engaging movie discovery experience with fast search and a visually appealing interface.',
    },
    {
      id: 'collab-hub',
      title: 'Collab Hub',
      description: 'A real-time collaboration platform for teams to share ideas, manage projects, and communicate. Features include shared boards, chat, and file sharing with live updates.',
      tech: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Tailwind CSS'],
      link: 'https://github.com/SubashKhulal123/Collabhub',
      images: [Collab, Collab2, Collab3, Collab4],
      icon: Users,
      features: [
        'Real-time chat with Socket.io.',
        'Shared project boards with drag-and-drop tasks.',
        'File sharing and team member management.',
        'Live notifications for team activity.',
        'User roles and permission control.',
      ],
      challenges: 'Managing real-time state synchronization across multiple clients and handling socket reconnection gracefully.',
      outcomes: 'Improved team productivity by centralizing communication and project tracking in one platform.',
    },
    {
      id: 'dukaan-pilot-ai',
      title: 'Dukaan Pilot AI',
      description: 'An AI-powered business assistant for small shop owners to manage inventory, track sales, and get smart insights. Includes a chatbot for business queries and automated low-stock alerts.',
      tech: ['React', 'Node.js', 'MongoDB', 'OpenAI API', 'Chart.js'],
      link: 'https://github.com/SubashKhulal123/Dukaan-Pilot-Al',
      images: [Dukaan, Dukaan2, Dukaan3, Dukaan4, Dukaan5],
      icon: Store,
      features: [
        'Inventory management with low-stock alerts.',
        'Sales dashboard with interactive charts.',
        'AI chatbot for business insights and queries.',
        'Customer and supplier management.',
        'Export reports to PDF/Excel.',
      ],
      challenges: 'Designing an intuitive UI for non-technical shop owners and ensuring AI responses are business-relevant.',
      outcomes: 'Empowered small retailers with data-driven insights, helping them reduce stockouts and improve sales tracking.',
    },
    {
      id: 'erp',
      title: 'ERP Pro Max',
      description: 'A comprehensive Enterprise Resource Planning system covering modules for HR, inventory, finance, and reporting. Designed for small to medium businesses to streamline operations.',
      tech: ['React', 'Node.js', 'MongoDB', 'Express', 'Chart.js'],
      link: 'https://github.com/SubashKhulal123/ERP-System',
      images: [Erp, Erp2, Erp3, Erp4, Erp5],
      icon: Building2,
      features: [
        'HR module with employee and payroll management.',
        'Inventory tracking with stock alerts.',
        'Finance module with income/expense tracking.',
        'Role-based access control for staff.',
        'Interactive dashboards and reports.',
      ],
      challenges: 'Building a scalable multi-module architecture and ensuring data consistency across interconnected modules.',
      outcomes: 'Provided SMEs with an affordable ERP solution that reduced manual record-keeping and improved operational visibility.',
    },
    {
      id: 'estatex',
      title: 'Estatex',
      description: 'A real estate listing platform where users can browse properties, filter by location and price, and contact agents. Includes an admin panel for property management.',
      tech: ['React', 'Node.js', 'MongoDB', 'Cloudinary', 'Tailwind CSS'],
      link: 'https://github.com/SubashKhulal123/Estatex-Pro',
      images: [Estatex, Estatex2, Estatex3, Estatex4, Estatex5],
      icon: Home,
      features: [
        'Property listings with image galleries.',
        'Advanced search and filter by price, location, type.',
        'Agent contact and inquiry system.',
        'Favorites and saved properties.',
        'Admin panel for listing management.',
      ],
      challenges: 'Optimizing image loading for multiple high-resolution property photos and implementing efficient search filters.',
      outcomes: 'Created a user-friendly property marketplace that simplified the search and inquiry process for buyers and agents.',
    },
    {
      id: 'knowledge',
      title: 'Knowledge OS',
      description: 'A personal knowledge management system for organizing notes, links, and documents. Features tagging, search, and a clean workspace for capturing and retrieving ideas.',
      tech: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
      link: 'https://github.com/SubashKhulal123/Knowledge-OS',
      images: [KnowledgeOS, KnowledgeOS2, KnowledgeOS3, KnowledgeOS4, KnowledgeOS5],
      icon: Brain,
      features: [
        'Rich text notes with markdown support.',
        'Tag-based organization and full-text search.',
        'Link saving with auto-preview.',
        'Folder and workspace management.',
        'Dark mode and distraction-free writing.',
      ],
      challenges: 'Implementing fast full-text search across large note collections and ensuring a smooth editing experience.',
      outcomes: 'Helped users build a second brain for ideas and research with quick retrieval and clean organization.',
    },
    {
      id: 'prosupport',
      title: 'Pro Support',
      description: 'A customer support ticketing system with live chat, ticket tracking, and knowledge base. Designed to help teams manage customer queries efficiently.',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
      link: 'https://github.com/SubashKhulal123/ProSupport',
      images: [Prosupport, Prosupport2, Prosupport3, Prosupport4, Prosupport5],
      icon: Headphones,
      features: [
        'Ticket creation and status tracking.',
        'Real-time live chat with support agents.',
        'Knowledge base with searchable articles.',
        'Agent dashboard with ticket assignment.',
        'Email notifications for ticket updates.',
      ],
      challenges: 'Handling concurrent live chat sessions and ensuring ticket state updates in real time without conflicts.',
      outcomes: 'Streamlined customer support workflows, reducing average response time and improving customer satisfaction.',
    },
    {
      id: 'splitsecond',
      title: 'Splitsecond',
      description: 'A fast-paced quiz and reaction game platform where users compete in time-based challenges. Includes leaderboards and multiplayer modes for engaging quick-play sessions.',
      tech: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
      link: 'https://github.com/SubashKhulal123/Splitsecond',
      images: [Splitsecond, Splitsecond2, Splitsecond3, Splitsecond4, Splitsecond5],
      icon: Zap,
      features: [
        'Timed quiz challenges with scoring.',
        'Real-time multiplayer mode via Socket.io.',
        'Global and friend leaderboards.',
        'Multiple game categories and difficulty levels.',
        'Responsive and animated game UI.',
      ],
      challenges: 'Ensuring low-latency real-time gameplay and synchronizing timers across clients in multiplayer mode.',
      outcomes: 'Delivered an engaging, competitive gaming experience with smooth real-time interactions.',
    },
    {
      id: 'teamtaskhub',
      title: 'Team Task Hub',
      description: 'A team task management app with boards, assignments, deadlines, and progress tracking. Built to help teams stay organized with a Kanban-style workflow.',
      tech: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
      link: 'https://github.com/SubashKhulal123/Team-Task-Hub',
      images: [Teamtaskhub, Teamtaskhub2, Teamtaskhub3, Teamtaskhub4, Teamtaskhub5],
      icon: ClipboardList,
      features: [
        'Kanban boards with drag-and-drop tasks.',
        'Task assignment and priority levels.',
        'Deadline tracking with reminders.',
        'Team member collaboration and comments.',
        'Progress dashboard with stats.',
      ],
      challenges: 'Implementing smooth drag-and-drop across columns and keeping task state consistent for multiple team members.',
      outcomes: 'Improved team organization and task visibility, reducing missed deadlines and improving accountability.',
    },
    {
      id: 'tictactoe',
      title: 'Tic Tac Toe',
      description: 'A modern take on the classic Tic Tac Toe game with AI opponent, score tracking, and smooth animations. Built as a fun frontend project with clean UI and logic.',
      tech: ['React', 'Tailwind CSS', 'Framer Motion'],
      link: 'https://github.com/SubashKhulal123/Tic-tac-toe',
      images: [Tictactoe, Tictactoe2, Tictactoe3, Tictactoe4, Tictactoe5],
      icon: Gamepad2,
      features: [
        'Two-player mode and AI opponent.',
        'Minimax algorithm for unbeatable AI.',
        'Score tracking across rounds.',
        'Smooth win animations and sound effects.',
        'Responsive board with clean UI.',
      ],
      challenges: 'Implementing the Minimax algorithm correctly and making the AI difficulty adjustable for different skill levels.',
      outcomes: 'Created a polished, replayable game that demonstrates solid React state management and algorithm implementation.',
    },
    {
      id: 'tour',
      title: 'Tour App',
      description: 'A travel and tour booking platform where users can explore destinations, view tour packages, and make bookings. Includes reviews and an admin panel for managing packages.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind CSS'],
      link: 'https://github.com/SubashKhulal123/Tour-App',
      images: [Tourapp, Tourapp2, Tourapp3, Tourapp4, Tourapp5],
      icon: Plane,
      features: [
        'Destination browsing with photo galleries.',
        'Tour package details and pricing.',
        'Booking system with Stripe payment.',
        'User reviews and ratings.',
        'Admin panel for managing tours.',
      ],
      challenges: 'Integrating secure booking payments and managing date-based availability for tour packages.',
      outcomes: 'Built a complete travel booking experience that simplified tour discovery and reservation for users.',
    },
  ];

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <section className="py-16 md:py-20 lg:py-24 bg-gradient-to-b from-gray-50 to-gray-100 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Project Not Found</h2>
          <Link
            to="/"
            className="inline-flex items-center bg-indigo-600 text-white px-5 py-2.5 md:px-6 md:py-3 rounded-full font-medium hover:bg-indigo-700 transition-colors duration-200 text-sm md:text-base"
          >
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5 mr-2" />
            Back to Home
          </Link>
        </div>
      </section>
    );
  }

  const Icon = project.icon;

  return (
    <section className="pt-20 md:pt-24 lg:pt-28 py-12 md:py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center bg-indigo-600 text-white px-4 py-2 md:px-5 md:py-2.5 lg:px-6 lg:py-3 rounded-full font-medium hover:bg-indigo-700 transition-colors duration-200 text-sm md:text-base mb-6"
        >
          <ArrowLeft className="w-4 h-4 md:w-5 md:h-5 mr-2" />
          Back to Projects
        </Link>

        <div className="flex items-center mb-6 md:mb-8">
          <Icon className="w-8 h-8 md:w-10 md:h-10 mr-3 md:mr-4 text-indigo-600" />
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">{project.title}</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          <div className="lg:col-span-2 space-y-4 md:space-y-6">
            <div className="relative">
              <img
                src={project.images[0]}
                alt={`${project.title} main`}
                className="w-full h-64 md:h-80 lg:h-96 object-cover rounded-xl md:rounded-2xl shadow-lg border border-gray-200"
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
              {project.images.slice(1).map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`${project.title} screenshot ${idx + 1}`}
                  className="w-full h-24 md:h-32 object-cover rounded-lg border border-gray-200"
                />
              ))}
            </div>

            <div className="bg-white p-4 md:p-6 rounded-xl md:rounded-2xl shadow-md border border-gray-200">
              <h2 className="text-lg md:text-xl lg:text-2xl font-semibold text-gray-900 mb-3 md:mb-4">Description</h2>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">{project.description}</p>
            </div>

            <div className="bg-white p-4 md:p-6 rounded-xl md:rounded-2xl shadow-md border border-gray-200">
              <h2 className="text-lg md:text-xl lg:text-2xl font-semibold text-gray-900 mb-3 md:mb-4">Key Features</h2>
              <ul className="list-disc pl-5 md:pl-6 text-gray-700 text-sm md:text-base space-y-2">
                {project.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-4 md:p-6 rounded-xl md:rounded-2xl shadow-md border border-gray-200">
              <h2 className="text-lg md:text-xl lg:text-2xl font-semibold text-gray-900 mb-3 md:mb-4">Challenges</h2>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">{project.challenges}</p>
            </div>

            <div className="bg-white p-4 md:p-6 rounded-xl md:rounded-2xl shadow-md border border-gray-200">
              <h2 className="text-lg md:text-xl lg:text-2xl font-semibold text-gray-900 mb-3 md:mb-4">Outcomes</h2>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">{project.outcomes}</p>
            </div>

            <div className="bg-white p-4 md:p-6 rounded-xl md:rounded-2xl shadow-md border border-gray-200">
              <h2 className="text-lg md:text-xl lg:text-2xl font-semibold text-gray-900 mb-3 md:mb-4">Technologies</h2>
              <div className="flex flex-wrap gap-2 md:gap-3">
                {project.tech.map((tech, idx) => (
                  <span
                    key={idx}
                    className="inline-block bg-indigo-50 text-indigo-700 text-xs md:text-sm font-medium px-3 py-1.5 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-semibold text-sm md:text-base transition-colors duration-200"
            >
              <ExternalLink className="w-5 h-5 md:w-6 md:h-6 mr-2" />
              View on GitHub
            </a>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white p-4 md:p-6 rounded-xl md:rounded-2xl shadow-lg border border-gray-200 sticky top-4 md:top-8">
              <h3 className="text-base md:text-lg lg:text-xl font-semibold text-gray-900 mb-3 md:mb-4">Project Overview</h3>
              <div className="space-y-3 md:space-y-4">
                <p className="text-gray-700 text-sm md:text-base">
                  <strong>Technologies:</strong><br />
                  <span className="text-gray-600">{project.tech.join(', ')}</span>
                </p>
                <p className="text-gray-700 text-sm md:text-base">
                  <strong>GitHub:</strong><br />
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:text-indigo-800 font-medium transition-colors duration-200 break-all"
                  >
                    {project.link}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}