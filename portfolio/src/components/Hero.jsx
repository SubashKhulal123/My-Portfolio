
import profile from '../assets/profile.jpeg'; 


export default function Hero() {
  return (
    <section id="hero" className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-16 md:py-20 mt-14 md:mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <img 
          src={profile} 
          alt="Subash Khulal" 
          className="w-24 h-24 md:w-32 md:h-32 rounded-full mx-auto mb-4 md:mb-6 object-cover border-4 border-white/30" 
        />
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2 md:mb-3 px-2">
          Hello, I'm Subash Khulal
        </h1>
        <p className="text-base md:text-lg lg:text-xl mb-6 md:mb-8 px-4 max-w-2xl mx-auto">
          Node.js Backend Software Developer | Building scalable apps with modern tech
        </p>
        <a 
          href="#contact" 
          className="inline-block bg-white text-indigo-600 px-5 py-2.5 md:px-6 md:py-3 rounded-full font-semibold hover:bg-gray-100 text-sm md:text-base transition-all duration-300 hover:scale-105"
        >
          Get in Touch
        </a>
      </div>
    </section>
  );
}