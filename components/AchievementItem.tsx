import React from "react";
import Image from "next/image";
import { AchievementItem as AchievementItemProps } from "@/types";
import clsx from "clsx";

const AchievementItem: React.FC<AchievementItemProps> = ({
  title,
  description,
  imageUrl,
  date,
  isCompleted,
}) => {
  return (
    <div
      className={clsx(
        "p-6 text-xs  ",
        isCompleted
          ? "bg-grey2 border text-background border-l-grey2 border-r-grey2 border-b-background"
          : "text-grey border border-l-grey2 border-r-grey border-b-0 first:border-t-0 last:border-b",
      )}
    >
      <div className="flex flex-row items-start gap-4">
        <div className="w-16 h-16 overflow-auto flex-shrink-0 rounded">
          <Image
            src={imageUrl}
            alt="Achievement"
            width={100}
            height={100}
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="flex-1 space-y-2">
          <div className="flex justify-between items-start">
            <h4
              className={clsx(
                "text-base flex justify-center ",
                isCompleted
                  ? "text-background font-semibold"
                  : "text-grey3 font-normal",
              )}
            >
              {title}
            </h4>
            <span className="text-sm max-md:hidden font-semibold">{date}</span>
          </div>
          <h4 className="list-disc  space-y-1 text-xs">{description}</h4>
          <p className="text-sm md:hidden font-semibold">{date}</p>
        </div>
      </div>
    </div>
  );
};

export default AchievementItem;
