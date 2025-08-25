"use client";

import React, { useState } from "react";
import Nav from "@/components/Nav";
import FeaturedBlog from "./FeaturedBlog";
import { ProjectList } from "public/data/projectList";
import { workList } from "public/data/workList";
import { ReadingList as ReadingItems } from "@/public/data/readingList";
import { ResearchList } from "@/public/data/researchList";
import WorkExperience from "./WorkExperience";
import ResearchExperience from "./ResearchExperience";
import ProjectItem from "@/components/ProjectItem";
import Image from "next/image";
import Link from "next/link";
import { Project, Blog, ProfileItem } from "types";
import { BsChevronLeft, BsChevronRight } from "react-icons/bs";
import {
  AiOutlineGithub,
  AiOutlineLinkedin,
  AiOutlineYoutube,
} from "react-icons/ai";
import ReadingItem from "./ReadingItem";

const PROFILE_ITEMS: Array<ProfileItem> = [
  {
    label: "Resume",
    page: "https://oabreuresume.tiiny.site",
  },
  {
    label: "Contact",
    page: "mailto:oja227@nyu.edu",
  },
];

const skills = [
  "C++",
  "Go",
  "Python",
  "CUDA",
  "SQL",
  "PyTorch",
  "AWS",
  "gRPC",
  "Docker",
  "Kubernetes",
  "DynamoDB",
  "Redis",
  "Metal",
  "OpenGL",
  "ffpmeg",
  "ONNX",
  "TensorRT",
  "XLA",
  "MLFlow",
];

const HomeSection = () => {
  const [currentProjectIndex, setCurrentProjectIndex] = useState<number>(0);
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const MAX_PROJECTS = 5;

  const handlePrevProject = () => {
    setCurrentProjectIndex((prev: number) =>
      prev === 0 ? MAX_PROJECTS - 1 : prev - 1,
    );
  };

  const handleNextProject = () => {
    setCurrentProjectIndex((prev: number) =>
      prev === MAX_PROJECTS - 1 ? 0 : prev + 1,
    );
  };

  const handleArrowHover = (direction: "left" | "right") => {
    const nextIndex =
      direction === "left"
        ? currentProjectIndex === 0
          ? MAX_PROJECTS - 1
          : currentProjectIndex - 1
        : currentProjectIndex === MAX_PROJECTS - 1
          ? 0
          : currentProjectIndex + 1;

    setHoveredProject(ProjectList[nextIndex]);
  };

  const featuredProject = ProjectList[currentProjectIndex];

  return (
    <section id="home">
      <div className="flex flex-col max-w-4xl m-auto text-grey text-lg">
        {/* Navigation */}
        <div className="flex justify-center md:justify-start my-5">
          <Nav />
        </div>

        {/* Profile Section */}
        <div className="flex flex-row max-md:flex-col md:mt-10 mb-5">
          {/* Profile Card */}
          <div className="flex flex-col md:w-1/3 justify-center">
            <section className="flex flex-col justify-center items-center max-md:border-grey py-5">
              {/* Profile Image */}
              <div className="flex justify-center">
                <div style={{ width: "100px", height: "100px" }}>
                  <Image
                    src="/headshot.webp"
                    alt="Oscar's Headshot"
                    width={100}
                    height={100}
                    style={{
                      width: "100px",
                      height: "100px",
                      objectPosition: "top center",
                    }}
                    className="object-cover rounded-full w-auto"
                  />
                </div>
              </div>

              {/* Profile Info */}
              <div className="flex flex-col justify-center items-center space-y-4 py-6 text-sm text-center text-grey">
                <h1 className="text-yellow text-lg font-bold">Oscar Abreu</h1>
                <h2 className="text-grey3 text-sm">
                  {" "}
                  Machine Learning Engineer
                </h2>
                <h3 className="text-xs text-grey2">
                  Georgia Institute of Technology <br />
                  MS Computer Science <br />
                  May 2027
                </h3>

                {/* Social Links */}
                <div className="flex flex-row items-center justify-center space-x-3 text-grey">
                  <a
                    href="https://github.com/cheeriosok"
                    rel="noreferrer"
                    target="_blank"
                  >
                    <AiOutlineGithub
                      className="hover:-translate-y-1 hover:text-grey3 transition-transform cursor-pointer text-yellow"
                      size={28}
                    />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/ojabreu/"
                    rel="noreferrer"
                    target="_blank"
                  >
                    <AiOutlineLinkedin
                      className="hover:-translate-y-1 hover:text-grey3 transition-transform cursor-pointer text-yellow"
                      size={28}
                    />
                  </a>
                  <a
                    href="https://www.youtube.com/channel/UCI3LSzJUvjdIm5gjrhzw7UA"
                    rel="noreferrer"
                    target="_blank"
                  >
                    <AiOutlineYoutube
                      className="hover:-translate-y-1 hover:text-grey3 transition-transform cursor-pointer text-yellow"
                      size={28}
                    />
                  </a>
                </div>

                {/* Profile Links */}
                <div className="items-center justify-center flex space-x-3">
                  {PROFILE_ITEMS.map((item, idx) => {
                    const isLastItem = idx === PROFILE_ITEMS.length - 1;
                    return (
                      <Link legacyBehavior key={idx} href={item.page}>
                        <a
                          className={`block md:inline-block rounded ${
                            isLastItem
                              ? "text-background bg-yellow border-yellow hover:bg-grey3 hover:text-background hover:border-grey3"
                              : "text-grey bg-background border-grey hover:bg-grey3 hover:text-background hover:border-grey3"
                          } border px-4 py-1`}
                        >
                          {item.label}
                        </a>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>

          {/* About Section */}
          <div className="flex flex-col font-light md:w-2/3 leading-relaxed text-sm space-y-6 text-grey font-mono">
            <h2 className="text-5xl font-bold flex max-md:justify-center text-grey3">
              Hey, I am&nbsp;<span className="text-yellow">Oscar</span>
            </h2>
            <p className="max-md:justify-center text-">
              I am a systems software engineer focused on multimedia machine
              learning systems, and efficient storage/retrieval. I aspire to
              spend the rest of my career working with low-level C++ and ML
              systems. I am looking to further develop these skills through
              full-time employment.
            </p>
            <p>
              {" "}
              Prior to my journey into software engineering through Arduino
              projects, I worked as a Medical Assistant in healthcare. This
              experience provided me with a strong foundation in clear
              communication and collaborative teamwork, skills that I have found
              translate seamlessly into effective software development.
            </p>
            <p className="text-grey">
              At the present moment,{" "}
              <a
                className="underline"
                href="https://github.com/oscarabreu/Portfolio"
              >
                this page is under construction
              </a>
              . Soon, it will track my technical tutorials, art and music! Stay
              tuned for updates!
            </p>
          </div>
        </div>

        <h3 className="text-begin text-2xl font-mono mt-5 text-grey3">
          Education
        </h3>
        <hr></hr>
        <div className="space-y-6 my-5">
          {/*{/*{/* GT Education */}
          <div className="text-grey rounded-xl p-6  text-xs">
            <div className="flex flex-row items-start gap-4">
              <div className="w-16 h-16 flex-shrink-0">
                <Image
                  src="/gt.png"
                  alt="GT logo"
                  width={60}
                  height={60}
                  className="object-contain"
                />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex justify-between items-start">
                  <h4 className="text-base font-semibold text-yellow">
                    Georgia Institute of Technology
                  </h4>
                  <span className="text-xs max-md:hidden">May 2027</span>
                </div>
                <p className="text-sm text-grey3">M.S, Computer Science</p>
                <p className="text-sm md:hidden">May 2027</p>
                <div className="space-y-2">
                  <p className="font-sm text-grey3 underline text-sm">
                    Coursework:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-sm">
                    <li className="font-sm">
                      Advanced Operating Systems, Foundations of Computer
                      Graphics
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          {/*<hr className="w-48 h-1 mx-auto my-4 bg-gray-100 border-0 rounded-sm md:my-10"></hr>*/}
          {/* NYU Education */}
          <div className=" text-grey rounded-xl p-6">
            <div className="flex flex-row items-start gap-4">
              <div className="w-16 h-16 flex-shrink-0">
                <Image
                  src="/nyu.svg"
                  alt="NYU logo"
                  width={60}
                  height={60}
                  className="object-contain"
                />
              </div>
              <div className="flex-1 space-y-2 text-grey">
                <div className="flex justify-between items-start">
                  <h4 className="text-base font-semibold text-yellow">
                    New York University
                  </h4>
                  <span className="text-xs max-md:hidden">Dec 2024</span>
                </div>

                <p className="text-sm text-grey3">
                  {" "}
                  Master of Science, Computer Engineering
                </p>
                <p className="text-sm md:hidden">Dec 2024</p>
                <div className="space-y-2 text-sm">
                  <p className="font-sm text-grey3 underline">Coursework:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      Discrete Mathematics, Operating Systems, Computer
                      Networking, Computer Architecture, Internet Architecture
                      and Protocols, Data Structures & Algorithms
                    </li>
                    <li>
                      Machine Learning, Deep Learning, High Performance Machine
                      Learning, Signal Processing
                    </li>
                  </ul>
                  <p className="font-medium text-grey3 underline">
                    Certifications/Awards:
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Bridge to Tandon, Merit Scholarship</li>
                    <li>Amazon Web Services: Solutions Architect</li>
                  </ul>
                  <p className="font-sm text-grey3 underline">Activities:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li> Society for Hispanic Professional Engineers - NYU </li>
                    <li> ColorStack NYC </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          {/*{/*{/* BU Education */}
          <div className="text-grey rounded-xl p-6  text-xs">
            <div className="flex flex-row items-start gap-4">
              <div className="w-16 h-16 flex-shrink-0">
                <Image
                  src="/bu.png"
                  alt="Bing logo"
                  width={60}
                  height={60}
                  className="object-contain"
                />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex justify-between items-start">
                  <h4 className="text-base font-semibold text-yellow">
                    Bachelor of Science in Biochemistry
                  </h4>
                  <span className="text-xs max-md:hidden">May 2021</span>
                </div>

                <p className="text-sm text-grey3">Binghamton University</p>
                <p className="text-sm md:hidden">May 2021</p>
                <div className="space-y-2 text-base">
                  {/*<p className=" text-grey3 underline text-sm">Research:</p>
                  <ul className="list-disc pl-5 space-y-1 text-sm">
                    <li>
                      Enzymatics and Protein Biochemstry - Innovation
                      Technologies Complex, Dr. Callahan - (2018-2019)
                    </li>
                  </ul>*/}
                  <p className="font-medium text-grey3 underline text-sm">
                    Certifications/Awards:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-sm">
                    <li>Dean&apos;s List</li>
                  </ul>
                  <p className=" text-grey3 underline text-sm">Activities:</p>
                  <ul className="list-disc pl-5 space-y-1 text-sm">
                    <li>
                      Piano Society of BU: Event Coordinator, Piano Instructor
                      (2016-2020)
                    </li>
                    <li>
                      Volunteer at Lourdes Hospital - Emergency Room
                      (2018-2020){" "}
                    </li>
                    <li>Big Brother Big Sister - Twin Cities (2018-2020)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Experience Section */}
        <h3 className="text-begin text-2xl font-mono mt-5 text-grey3">
          Experience
        </h3>
        <hr></hr>
        <div className="space-y-6 my-5">
          {workList.map((experience, idx) => (
            <WorkExperience
              key={idx}
              companyLogo={experience.companyLogo}
              title={experience.title}
              company={experience.company}
              date={experience.date}
              location={experience.location}
              description={experience.description}
              technologies={experience.technologies}
              color={experience.color}
            />
          ))}
        </div>
        {/* Research Section */}
        <h3 className="text-begin text-2xl font-mono mt-5 text-grey3">
          Research
        </h3>
        <hr></hr>
        <div className="space-y-6 my-5">
          {ResearchList.map((experience, idx) => (
            <ResearchExperience
              key={idx}
              companyLogo={experience.companyLogo}
              title={experience.title}
              company={experience.company}
              date={experience.date}
              location={experience.location}
              description={experience.description}
              color={experience.color}
            />
          ))}
        </div>
        {/* Skills Section */}
        <div className="text-begin text-2xl font-mono mt-5 text-grey3">
          Skills
        </div>
        <hr></hr>
        <div className="flex flex-col rounded-xl my-5 p-6 ">
          <div className="w-7/8 flex flex-wrap flex-row justify-center text-xs">
            {skills.map((skill, idx) => (
              <p
                key={idx}
                className="border rounded px-3 py-1 mx-1 my-1 bg-yellow text-background border-yellow"
              >
                {skill}
              </p>
            ))}
          </div>
        </div>
        {/* Projects Section */}
        <div className="text-begin text-2xl font-mono mt-5 text-grey3">
          Projects
        </div>
        <hr></hr>

        <div className="flex flex-col items-center my-5">
          <div className="flex items-center w-full max-w-4xl mx-auto">
            <button
              className="text-yellow hover:text-grey3 transition-colors p-2"
              onClick={handlePrevProject}
              onMouseEnter={() => handleArrowHover("left")}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <BsChevronLeft size={24} />
            </button>

            <div className="flex-1 rounded-xl p-6 ">
              <ProjectItem
                title={featuredProject.title}
                category={featuredProject.category}
                tag={featuredProject.tag}
                description={featuredProject.description}
                technologies={featuredProject.technologies}
                imageSrc={featuredProject.imageSrc}
                githubLink={featuredProject.githubLink}
              />
            </div>

            <button
              className="text-yellow hover:text-grey3 transition-colors p-2"
              onClick={handleNextProject}
              onMouseEnter={() => handleArrowHover("right")}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <BsChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Blog and Reading List Section */}
        <div className="flex flex-col">
          <div className="flex flex-col md:flex-row mt-5">
            <h4 className="text-2xl text-start font-mono text-grey3 w-full md:w-1/2">
              Recent Blogs
            </h4>
            <h4 className="text-2xl text-start font-mono text-grey3 w-full md:w-1/2 max-md:hidden">
              Reading List
            </h4>
          </div>
          <hr></hr>

          <div className="flex flex-col md:flex-row text-sm my-5">
            <div className="flex flex-col h-full justify-between text-center w-full md:w-1/2 rounded-xl p-6 md:mr-3 ">
              <FeaturedBlog
                title="Machine Learning - Understanding ML and Data-Driven Solutions"
                link="https://www.notion.so/Machine-Learning-Understanding-ML-and-Data-Driven-Soutions-97ae336cecdc472fa439acb51ce31322"
                tags={["Machine Learning", "Python", "Pandas"]}
              />
              <FeaturedBlog
                title="Machine Learning - Linear Regression in Depth"
                link="https://amazing-sunstone-9aa.notion.site/Machine-Learning-Linear-Regression-in-Depth-4c82bea6f259438582dcea81136c3579?pvs=4"
                tags={["Machine Learning", "Python"]}
              />
              <FeaturedBlog
                title="Machine Learning - Optimizations and Gradient Descent"
                link="https://amazing-sunstone-9aa.notion.site/Machine-Learning-Optimizations-and-Gradient-Descent-f77e5e52496748488deb170345e5cbaa?pvs=4"
                tags={["Graphics", "C++"]}
              />
              <FeaturedBlog
                title="High Performance Machine Learning - Notes"
                link="https://amazing-sunstone-9aa.notion.site/NYU-High-Performance-Machine-Learning-c62eea8affcf49f68daffad6a073ae6a?pvs=4"
                tags={["Machine Learning", "C++", "Pytorch"]}
              />
            </div>
            <h4 className="text-2xl text-start font-mono text-grey3 w-full md:w-1/2 md:hidden pt-5">
              Reading List
            </h4>
            <hr className="md:hidden"></hr>
            <div className="w-full md:w-1/2 md:ml-3 flex flex-col text-center justify-evenly rounded-xl p-6  space-y-6">
              {ReadingItems.map((item, index) => (
                <ReadingItem
                  key={index}
                  imageUrl={item.imageUrl}
                  description={item.description}
                  notesLink={item.notesLink}
                  bookName={item.bookName}
                  bookAuthor={item.bookAuthor}
                  bookLink={item.bookLink}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSection;
