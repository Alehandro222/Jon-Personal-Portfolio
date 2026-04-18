import React from 'react';

const AboutMe = () => {
  return (
    <section id="about" className="scroll-mt-24">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 md:p-12 transition-colors">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-4xl font-bold shrink-0">
            JA
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 transition-colors">Dionisio, Jon Bernard A.</h2>
            <p className="text-blue-600 dark:text-blue-400 font-medium mb-4">IT Management & Cybersecurity Specialist</p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl transition-colors">
              I am a passionate IT professional with a strong interest in cybersecurity and network management. I have experience in database administration and a solid understanding of IT principles. I am eager to apply my skills and knowledge to real-world challenges and contribute to the field of information technology.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default AboutMe;