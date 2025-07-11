// components/WorkExperience.tsx
import React from 'react';
import Image from 'next/image';

interface ResearchExperienceProps {
  companyLogo: string;
  title: string;
  company: string;
  date: string;
  location: string;
  description: string[];
  color: string;
}

const ResearchExperience: React.FC<ResearchExperienceProps> = ({
  companyLogo,
  title,
  company,
  date,
  location,
  description,
  color
}) => {
  return (
    <div className=" text-grey rounded-xl p-6">
      <div className="flex flex-row items-start gap-4">
        <div className="w-16 h-16 flex-shrink-0">
          <Image 
            src={companyLogo}
            alt={`${company} logo`}
            width={60}
            height={60}
            className="object-contain"
          />
        </div>
        <div className="flex-1 space-y-2 text-grey">
          <div className="flex justify-between items-start">
            <h4 className="text-base font-medium text-yellow">{title}</h4>
            <span className="text-sm max-md:hidden">{date}</span>
          </div>
          
          <p className="text-sm">{company}</p>
          <p className="text-sm">{location}</p>
          <p className="text-sm md:hidden">{date}</p>
          
          <div className="space-y-2 text-base">
            <p className="text-sm text-grey3 underline">Responsibilities:</p>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              {description.map((desc, idx) => (
                <li key={idx}>{desc}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResearchExperience;