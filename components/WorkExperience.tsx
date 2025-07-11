// components/WorkExperience.tsx
import React from 'react';
import Image from 'next/image';

interface WorkExperienceProps {
  companyLogo: string;
  title: string;
  company: string;
  date: string;
  location: string;
  description: string[];
  technologies: string[];
  color: string;
}

const WorkExperience: React.FC<WorkExperienceProps> = ({
  companyLogo,
  title,
  company,
  date,
  location,
  description,
  technologies,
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
            <h4 className="text-base font-semi-bold text-yellow">{title}</h4>
            <span className="text-xs max-md:hidden">{date}</span>
          </div>
          
          <p className="text-sm text-grey3">{company}</p>
          <p className="text-sm">{location}</p>
          <p className="text-xs md:hidden">{date}</p>
          
          <div className="space-y-2 text-sm">
            <p className="text-sm text-grey3 underline">Responsibilities:</p>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              {description.map((desc, idx) => (
                <li key={idx}>{desc}</li>
              ))}
            </ul>

            <p className="font-medium text-grey3 underline">Technologies:</p>
            <div className="flex flex-col">
              <div className="w-full flex flex-wrap flex-row justify-start text-xs">
                {technologies.map((tech, idx) => (
                  <p
                    key={idx}
                    className="border rounded px-3 py-1 mx-1 my-1 bg-yellow text-background border-yellow"
                  >
                    {tech}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkExperience;