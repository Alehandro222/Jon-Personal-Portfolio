import React from 'react';

const Experience = () => {
  const experiences = [
    {
      role: "Database Administrator Intern",
      company: "Blue Builders Unite.",
      period: "Summer 2023",
      description: "Managed and optimized database performance using MySQL. Assisted in data migration and implemented backup strategies to ensure data integrity."
    },
    {
      role: "Cybersecurity Manager",
      company: "Red Shield Security",
      period: "2022 — Present",
      description: "Conducted security assessments and implemented protective measures to safeguard against cyber threats. Monitored network traffic and investigated potential security incidents."
    }
  ];

   return (
    <section id="experience" className="scroll-mt-24">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 border-l-4 border-blue-600 dark:border-blue-400 pl-4 transition-colors">Experience</h2>
      <div className="relative border-l-2 border-gray-200 dark:border-gray-700 ml-3 space-y-8 transition-colors">
        {experiences.map((exp, index) => (
          <div key={index} className="relative pl-8">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-600 dark:bg-blue-400 border-4 border-gray-50 dark:border-gray-900 shadow-sm transition-colors"></div>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm dark:shadow-gray-900/20 border border-gray-100 dark:border-gray-700 p-6 transition-all">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white transition-colors">{exp.role}</h3>
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400 transition-colors">{exp.period}</span>
              </div>
              <p className="text-blue-600 dark:text-blue-400 font-medium text-sm mb-3 transition-colors">{exp.company}</p>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed transition-colors">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;