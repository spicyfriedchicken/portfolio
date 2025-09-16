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
import headshot from "@/public/headshot.webp";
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
  "SDL2",
  "ffpmeg",
  "ONNX",
  "TensorRT",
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
      <div className="flex flex-col max-w-4xl m-auto text-grey text-lg leading-relaxed">
        {/* Navigation */}
        <div className="flex justify-center md:justify-start my-5">
          <Nav />
        </div>

        {/* Profile Section */}
        <div className="flex flex-row max-md:flex-col md:mt-10 md:border-l md:border-r md:border-t border-grey3">
          {/* Profile Card */}
          <div className="flex flex-col md:w-1/3 justify-center border-r max-md:border-l max-md:border-t">
            <section className="flex flex-col justify-center items-center max-md:border-grey py-5">
              {/* Profile Image */}
              <div className="flex justify-center">
                <div className="flex justify-center">
                  <Image
                    src={headshot}
                    alt="Oscar's Headshot"
                    width={100}
                    height={100}
                    className="h-[100px] w-[100px] object-cover rounded-full"
                    sizes="100px" // <— important for a fixed-size avatar
                    placeholder="blur" // <— perceived speed
                    priority // <— keep if above-the-fold / LCP
                    decoding="async" // (default, explicit is fine)
                  />
                </div>
              </div>

              {/* Profile Info */}
              <div className="flex flex-col justify-center items-center space-y-4 py-6 text-sm text-center text-grey">
                <h1 className="text-grey3 text-lg font-bold">Oscar Abreu</h1>
                <h2 className="text-grey2 text-sm">
                  {" "}
                  Machine Learning Engineer
                </h2>
                <h3 className="text-xs text-grey">
                  Georgia Institute of Technology <br />
                  MS Computer Science <br />
                  May 2027
                </h3>

                {/* Social Links */}
                <div className="flex flex-row items-center justify-center space-x-3 text-grey">
                  <a
                    href="https://github.com/spicyfriedchicken"
                    rel="noreferrer"
                    target="_blank"
                  >
                    <AiOutlineGithub
                      className="hover:-translate-y-1 hover:text-grey3 transition-transform cursor-pointer text-grey"
                      size={28}
                    />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/oja227/"
                    rel="noreferrer"
                    target="_blank"
                  >
                    <AiOutlineLinkedin
                      className="hover:-translate-y-1 hover:text-grey3 transition-transform cursor-pointer text-grey"
                      size={28}
                    />
                  </a>
                  <a
                    href="https://www.youtube.com/channel/UCI3LSzJUvjdIm5gjrhzw7UA"
                    rel="noreferrer"
                    target="_blank"
                  >
                    <AiOutlineYoutube
                      className="hover:-translate-y-1 hover:text-grey3 transition-transform cursor-pointer text-grey"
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
                              ? "text-background bg-grey3 border-grey3 hover:bg-grey3 hover:text-background hover:border-grey3"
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
          <div className="flex flex-col md:w-2/3 leading-relaxed text-sm">
            <div className="max-md:border-l max-md:border-r max-md:border-t">
              <h3 className="text-begin text-xl  text-background font-bold text-center my-3 max-md:border-l max-md:border-r max-md:border-t bg-grey2">
                Intro
              </h3>
              <hr></hr>
            </div>
            <div className="flex items-center justify-center max-md:border-l max-md:border-r h-full">
              <div className="flex flex-col space-y-2 md:mx-4 leading-relaxed text-sm px-3 text-grey2 max-md:space-y-6 my-3 ">
                <p className="text-sm">
                  I am a systems software engineer passionate about multimedia
                  machine learning, storage and retrieval systems, backend
                  engineering, and graphics. My journey began with small Arduino
                  projects during my time in retail and healthcare, gradually
                  evolving into a deeper focus on systems and performance-driven
                  development across multiple domains.
                </p>
                <p>
                  I aim to continue growing through internships, full-time
                  opportunities, and a commitment to life-long
                  learning—especially in tackling challenges that push the
                  boundaries of performance and efficiency.
                </p>
                <p>
                  This page is currently under construction. Soon, it will
                  feature my technical tutorials, achievements, and music ...
                  stay tuned!
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-l border-r">
          <h3 className="text-center text-xl my-3 bg-grey2 text-background font-bold">
            Education
          </h3>
        </div>
        <div className="border">
          {/*{/*{/* GT Education */}
          <div className="text-grey  p-6 border-b text-xs">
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
                  <h4 className="text-base font-semibold text-grey3">
                    Georgia Institute of Technology
                  </h4>
                  <span className="text-xs max-md:hidden">May 2027</span>
                </div>
                <p className="text-sm text-grey3">
                  Master of Science, Computer Science
                </p>
                <p className="text-sm md:hidden">May 2027</p>
              </div>
            </div>
            <div className="space-y-2 pt-2">
              <p className="font-sm text-grey3 underline text-sm">
                Coursework:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm">
                <li className="font-sm">
                  Advanced Operating Systems, Foundations of Computer Graphics
                </li>
              </ul>
            </div>
          </div>
          {/* NYU Education */}
          <div className=" text-grey p-6 border-b">
            <div className="flex flex-row items-start gap-4">
              <div className="w-16 h-16 flex-shrink-0 md:-mt-3">
                <Image
                  src="/nyu.png"
                  alt="NYU logo"
                  width={80}
                  height={80}
                  className="object-contain "
                />
              </div>
              <div className="flex-1 space-y-2 text-grey">
                <div className="flex justify-between items-start">
                  <h4 className="text-base font-semibold text-grey3">
                    New York University
                  </h4>
                  <span className="text-xs max-md:hidden">Jan 2025</span>
                </div>

                <p className="text-sm text-grey3">
                  {" "}
                  Master of Science, Electrical and Computer Engineering
                </p>
                <p className="text-sm md:hidden">Dec 2024</p>
              </div>
            </div>
            <div className="space-y-2 pt-4 text-sm">
              <p className="font-sm text-grey3 underline md:pt-2">
                Coursework:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  Discrete Mathematics, Operating Systems, Computer Networking,
                  Computer Architecture, Internet Architecture and Protocols,
                  Data Structures & Algorithms
                </li>
                <li>
                  Machine Learning, Deep Learning, High Performance Machine
                  Learning, Digital Signal Processing
                </li>
              </ul>
              <p className="font-medium text-grey3 underline">
                Certifications/Awards:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Bridge to Tandon, Merit Scholarship</li>
                <li className="underline">
                  {" "}
                  <a href="https://www.credly.com/badges/07b44dd0-3100-4005-b30f-906f31f6a8d6">
                    Amazon Web Services: Solutions Architect
                  </a>
                </li>
              </ul>
              <p className="font-sm text-grey3 underline">Activities:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li> Society for Hispanic Professional Engineers - NYU </li>
                <li> ColorStack NYC </li>
              </ul>
            </div>
          </div>
          {/*{/*{/* BU Education */}
          <div className="text-grey p-6 text-xs">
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
                  <h4 className="text-base font-semibold text-grey3">
                    Bachelor of Science in Biochemistry
                  </h4>
                  <span className="text-xs max-md:hidden">May 2021</span>
                </div>

                <p className="text-sm text-grey3">Binghamton University</p>
                <p className="text-sm md:hidden">May 2021</p>
              </div>
            </div>
            <div className="space-y-2 pt-2 text-base">
              <p className="font-medium text-grey3 underline text-sm">
                Certifications/Awards:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm">
                <li>Dean&apos;s List</li>
              </ul>
              <p className=" text-grey3 underline text-sm">Activities:</p>
              <ul className="list-disc pl-5 space-y-1 text-sm">
                <li>
                  Piano Society of BU: Event Coordinator and Piano Instructor
                  (2018-2020)
                </li>
                <li>
                  Volunteer at Lourdes Hospital - Emergency Room
                  (2019-2020){" "}
                </li>
                <li>Big Brother Big Sister - Twin Cities (2018-2020)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Experience Section */}
        {/*<div className="border-l border-r">
          <h3 className="text-xl font-mono my-3 text-center font-bold bg-grey2 text-background">
            Experience
          </h3>
        </div>
        <div className="">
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
          <hr></hr>
        </div>*/}
        {/* Research Section */}
        <div className="border-l border-r">
          <h3 className="text-xl font-mono my-3 text-center bg-grey2 text-background font-bold">
            Research
          </h3>
        </div>
        <hr></hr>
        <div className="">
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
        {/*<div className="text-begin text-2xl font-mono mt-5 text-grey3">
          Skills
        </div>
        <hr></hr>
        <div className="flex flex-col rounded-xl my-5 p-6 ">
          <div className="w-7/8 flex flex-wrap flex-row justify-center text-xs">
            {skills.map((skill, idx) => (
              <p
                key={idx}
                className="border rounded px-3 py-1 mx-1 my-1 bg-grey3 text-background border-grey3"
              >
                {skill}
              </p>
            ))}
          </div>
        </div>*/}
        {/* Projects Section */}
        <div className="border-l border-r">
          <div className="text-xl my-3 font-mono font-bold text-center text-background bg-grey2">
            Projects
          </div>
        </div>

        <div className="flex flex-col items-center border ">
          <div className="flex items-center w-full max-w-4xl mx-auto">
            <button
              className="text-grey2 hover:text-grey3 transition-colors p-2"
              onClick={handlePrevProject}
              onMouseEnter={() => handleArrowHover("left")}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <BsChevronLeft size={24} />
            </button>

            <div className="flex-1 ">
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
              className="text-grey2 hover:text-grey3 transition-colors p-2"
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
          <div className="flex flex-col md:flex-row  border-l border-r">
            <h4 className="text-xl text-center font-mono text-background bg-grey2 w-full my-3 md:border-r md:w-1/2 font-bold md:border-background">
              Recent Blogs
            </h4>
            <h4 className="text-xl text-center font-mono text-background bg-grey2 w-full my-3 md:border-l md:w-1/2 max-md:hidden font-bold md:border-background">
              Reading List
            </h4>
          </div>
          <hr></hr>

          <div className="flex flex-col md:flex-row text-sm md:border-l md:border-r md:border-b md:items-stretch">
            <div className="flex flex-col w-full md:w-1/2 max-md:border-l border-r md:items-stretch text-center">
              <FeaturedBlog
                title="Machine Learning - Understanding ML and Data-Driven Solutions"
                link="https://www.notion.so/Machine-Learning-Understanding-ML-and-Data-Driven-Soutions-97ae336cecdc472fa439acb51ce31322"
                tags={["Machine Learning", "Python", "Pandas"]}
                className="flex-1 basis-0 flex flex-col"
              />
              <FeaturedBlog
                title="Machine Learning - Linear Regression in Depth"
                link="https://amazing-sunstone-9aa.notion.site/Machine-Learning-Linear-Regression-in-Depth-4c82bea6f259438582dcea81136c3579?pvs=4"
                tags={["Machine Learning", "Python"]}
                className="flex-1 basis-0 flex flex-col"
              />
              <FeaturedBlog
                title="Machine Learning - Optimizations and Gradient Descent"
                link="https://amazing-sunstone-9aa.notion.site/Machine-Learning-Optimizations-and-Gradient-Descent-f77e5e52496748488deb170345e5cbaa?pvs=4"
                tags={["Graphics", "C++"]}
                className="flex-1 basis-0 flex flex-col"
              />
              <FeaturedBlog
                title="High Performance Machine Learning - Notes"
                link="https://amazing-sunstone-9aa.notion.site/NYU-High-Performance-Machine-Learning-c62eea8affcf49f68daffad6a073ae6a?pvs=4"
                tags={["Machine Learning", "C++", "Pytorch"]}
                className="flex-1 basis-0 flex flex-col border-b-0"
              />
            </div>
            <div className="max-md:border-l max-md:border-r max-md:border-t">
              <h4 className="font-bold text-xl font-mono text-background bg-grey3 w-full md:w-1/2 md:hidden my-3 text-center max-md:border-l max-md:border-r max-md:border-t">
                Reading List
              </h4>
            </div>
            <hr className="md:hidden" />
            <div className="md:w-1/2 flex flex-col max-md:text-center max-md:border-l max-md:border-r md:justify-between md:items-stretch">
              {ReadingItems.map((item, index) => (
                <ReadingItem
                  key={index}
                  imageUrl={item.imageUrl}
                  description={item.description}
                  notesLink={item.notesLink}
                  bookName={item.bookName}
                  bookAuthor={item.bookAuthor}
                  bookLink={item.bookLink}
                  className="flex py-3 border-b md:last:border-b-0"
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
