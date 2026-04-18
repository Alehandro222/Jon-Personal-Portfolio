import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      category: "Basic Frontend",
      skills: ["React", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS"]
    },
    {
      category: "Networking & Cybersecurity",
      skills: ["Networking Fundamentals", "Cybersecurity Principles", "Cable Management", "Network Troubleshooting", "Security Best Practices"]
    },
    {
      category: "Tools & Others",
      skills: ["Git", "GitHub", "VS Code", "Figma", "Agile/Scrum"]
    }
  ];

   return (
    <section id="skills" className="scroll-mt-24">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 border-l-4 border-blue-600 dark:border-blue-400 pl-4 transition-colors">Skills</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {skillCategories.map((cat, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm dark:shadow-gray-900/20 border border-gray-100 dark:border-gray-700 p-6 transition-all">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 transition-colors">{cat.category}</h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill, i) => (
                <span 
                  key={i} 
                  className="px-3 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:text-blue-700 dark:hover:text-blue-400 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;