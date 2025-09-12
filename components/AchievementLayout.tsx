"use client";

import React from "react";
import Nav from "./Nav";
import { AchievementList } from "@/public/data/achievementList"; // adjust path if needed
import AchievementItem from "./AchievementItem";

const AchievementLayout: React.FC = () => {
  return (
    <section id="home">
      <div className="flex flex-col max-w-4xl m-auto text-grey text-lg font-mono">
        <div className="flex justify-center md:justify-start my-5">
          <Nav />
        </div>

        <h1 className="text-3xl py-5 font-bold max-md:text-center text-grey3">
          Achievements
        </h1>

        {/* Search and Filter Controls */}
        <div className="flex flex-col md:flex-row justify-between">
          {/* search UI (commented out) */}
          <div className="flex flex-col md:w-3/5" />
        </div>

        <hr className="border-[#333333] my-4" />

        {/* Render Achievement Items */}
        <div className="border-grey3 border-t">
          {AchievementList.map((achievement, index) => (
            <AchievementItem
              key={index}
              title={achievement.title}
              description={achievement.description}
              imageUrl={achievement.imageUrl}
              date={achievement.date}
              isCompleted={achievement.isCompleted}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementLayout;
