import React from 'react';
import type { DateIdea } from '../types';

interface DateIdeaCardProps {
  idea: DateIdea;
}

const CategoryIcon: React.FC<{ category: string }> = ({ category }) => {
  // Fix: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
  const iconMap: { [key: string]: React.ReactElement } = {
    'adventurous': <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.024.217 1.464l-.657.985a.75.75 0 0 1-1.239-.096l-.657-.985a1.125 1.125 0 0 0-1.906 0l-.657.985a.75.75 0 0 1-1.239.096l-.657-.985c-.318-.44-.225-1.095.217-1.464l1.068-.89a1.125 1.125 0 0 0 .405-.864v-.568c0-.481.387-.868.868-.868h.684c.48 0 .868.387.868.868Z" />,
    'relaxing': <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.475 2.118A2.25 2.25 0 0 0 .8 19.565c.328-.463.668-.928 1.018-1.385A2.25 2.25 0 0 1 5.032 15a3 3 0 0 0 0-2.288 2.25 2.25 0 0 1-.6-1.625c0-.934.524-1.771 1.34-2.164A3 3 0 0 0 9.53 9.752a3 3 0 0 0 5.78-1.128 2.25 2.25 0 0 1 2.475-2.118 2.25 2.25 0 0 0 1.433-2.321c-.328.463-.668.928-1.018 1.385A2.25 2.25 0 0 1 18.968 7.5a3 3 0 0 0 0 2.288 2.25 2.25 0 0 1 .6 1.625c0 .934-.524 1.771-1.34 2.164a3 3 0 0 0-4.04-1.684Z" />,
    'creative': <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />,
    'foodie': <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 0 0-3.7-3.7 48.678 48.678 0 0 0-7.324 0 4.006 4.006 0 0 0-3.7 3.7c-.092 1.21-.138 2.43-.138 3.662v.513A1.625 1.625 0 0 0 6 14.125V18a2.25 2.25 0 0 0 2.25 2.25h8.5A2.25 2.25 0 0 0 19 18v-3.875a1.625 1.625 0 0 0-1.5-1.625v-.513Z" />,
    'at home': <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />,
    'default': <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
  };
  const key = category.toLowerCase().trim();
  const icon = iconMap[key] || iconMap['default'];
  
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      {icon}
    </svg>
  );
};

export const DateIdeaCard: React.FC<DateIdeaCardProps> = ({ idea }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out flex flex-col h-full border border-soft-pink">
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-4">
            <span className="inline-block bg-soft-pink text-rose-gold text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">{idea.category}</span>
            <span className="text-muted-gold font-bold text-lg">{idea.cost}</span>
        </div>
        <h3 className="text-2xl font-serif font-bold text-charcoal mb-3">{idea.title}</h3>
        <p className="text-charcoal/80 font-sans text-base leading-relaxed">
          {idea.description}
        </p>
      </div>
      <div className="bg-cream/50 px-6 py-4 flex items-center justify-start text-rose-gold/80">
        <CategoryIcon category={idea.category} />
        <span className="ml-2 text-sm font-semibold capitalize">{idea.category} Activity</span>
      </div>
    </div>
  );
};
