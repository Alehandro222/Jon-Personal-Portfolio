import React from 'react';

const Education = () => {
  const education = [
    {
      degree: "Bachelor of Information Technology",
      school: "University of the Cordilleras",
      year: "2024 — 2028",
      details: "Relevant coursework: Data Structures, Algorithms, Web Development, Database Systems"
    },
    {
      degree: "High School Diploma",
      school: "Star Colleges",
      year: "2018 — 2022",
      details: "Focus on Mathematics and Computer Science"
    }
  ];

   return (
    <section id="education" className="scroll-mt-24">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 border-l-4 border-blue-600 dark:border-blue-400 pl-4 transition-colors">Education</h2>
      <div className="space-y-6">
        {education.map((edu, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm dark:shadow-gray-900/20 border border-gray-100 dark:border-gray-700 p-6 hover:shadow-md dark:hover:shadow-gray-900/30 transition-all">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white transition-colors">{edu.degree}</h3>
              <span className="text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-full whitespace-nowrap transition-colors">
                {edu.year}
              </span>
            </div>
            <p className="text-gray-700 dark:text-gray-300 font-medium mb-2 transition-colors">{edu.school}</p>
            <p className="text-gray-600 dark:text-gray-400 text-sm transition-colors">{edu.details}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;