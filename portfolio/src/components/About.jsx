
import { Briefcase, Book } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-12 md:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-8 text-center">
          About Me
        </h2>
        
        <div className="max-w-3xl mx-auto">
          <p className="text-base md:text-lg text-gray-600 mb-6 md:mb-8 leading-relaxed">
            I'm Subash Khulal, a dedicated Node.js backend developer with a passion for creating efficient, scalable web applications. Currently, I serve as a backend developer at Abacus Digital Agency in Biratnagar, where I focus on building robust server-side solutions. Additionally, I work remotely as a backend developer at Eduvantech in Itahari, handling Node.js-based projects. With a strong foundation in full-stack development, I enjoy integrating payment gateways like Khalti and eSewa, as well as notification systems using Twilio, to deliver seamless user experiences.
          </p>
          
          <div className="space-y-6 md:space-y-8">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4 flex items-center">
                <Briefcase className="w-5 h-5 md:w-6 md:h-6 mr-2" /> 
                <span className="text-lg md:text-xl">Experience</span>
              </h3>
              <ul className="space-y-3 md:space-y-4 pl-4 md:pl-6">
                <li className="text-base md:text-lg text-gray-600 list-disc">
                  <span className="font-medium">Backend Developer at Abacus Digital Agency, Kalopul, Kathmandu (Current)</span> - Developing API endpoints and database integrations for digital projects.
                </li>
                <li className="text-base md:text-lg text-gray-600 list-disc">
                  <span className="font-medium">Remote Backend Developer at Eduvantech, Itahari (Current)</span> - Building Node.js backends for educational tech solutions.
                </li>
                <li className="text-base md:text-lg text-gray-600 list-disc">
                  <span className="font-medium">Remote Backend Developer at Ranga Incorporated ptv.ltd, Kathmandu (2023-2024)</span> - Assisted in full-stack development for e-commerce apps.
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4 flex items-center">
                <Book className="w-5 h-5 md:w-6 md:h-6 mr-2" /> 
                <span className="text-lg md:text-xl">Education</span>
              </h3>
              <ul className="space-y-3 md:space-y-4 pl-4 md:pl-6">
                <li className="text-base md:text-lg text-gray-600 list-disc">
                  <span className="font-medium">+2 from Sushma College</span> - passed out in 2078 BS (2021 AD)
                </li>
                <li className="text-base md:text-lg text-gray-600 list-disc">
                  <span className="font-medium">Bachelor's degree from IIC Itahari International College</span> - graduated in 2024/2025
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}