
import {
  Code,
  Server,
  Database,
  Code2,
  FileCode,
  Layout,
  Phone,
  CreditCard,
  Network,
  Box,
  Github,
} from 'lucide-react';

export default function Skills() {
  const skills = [
    {
      name: 'Node.js',
      link: 'https://nodejs.org/',
      icon: Server,
    },
    {
      name: 'MongoDB',
      link: 'https://www.mongodb.com/',
      icon: Database,
    },
    {
      name: 'React',
      link: 'https://react.dev/',
      icon: Code2,
    },
    {
      name: 'JavaScript',
      link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
      icon: Code,
    },
    {
      name: 'HTML/CSS',
      link: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
      icon: FileCode,
    },
    {
      name: 'Tailwind CSS',
      link: 'https://tailwindcss.com/',
      icon: Layout,
    },
    {
      name: 'Twilio',
      link: 'https://www.twilio.com/',
      icon: Phone,
    },
    {
      name: 'Stripe',
      link: 'https://stripe.com/',
      icon: CreditCard,
    },
    {
      name: 'Khalti',
      link: 'https://docs.khalti.com/',
      icon: CreditCard,
    },
    {
      name: 'eSewa',
      link: 'https://esewa.com.np/',
      icon: CreditCard,
    },
    {
      name: 'Git',
      link: 'https://github.com/',
      icon: Github,
    },
    {
      name: 'RESTful APIs',
      link: 'https://restfulapi.net/',
      icon: Network,
    },
    {
      name: 'Express.js',
      link: 'https://expressjs.com/',
      icon: Box,
    },
  ];

  return (
    <section id="skills" className="py-12 md:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-8 md:mb-10 lg:mb-12 text-center">
          My Skills
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4 lg:gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <a
                key={index}
                href={skill.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-200 text-center"
              >
                <Icon className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 mb-2 text-indigo-600" />
                <span className="text-xs md:text-sm font-medium text-gray-700">
                  {skill.name}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}