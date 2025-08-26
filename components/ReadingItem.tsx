import React from "react";
import Image from "next/image";
import { AiFillCaretLeft, AiFillCaretRight } from "react-icons/ai";
import { ReadingItem as ReadingItemProps } from "@/types";

const ReadingItem: React.FC<ReadingItemProps> = ({
  imageUrl,
  notesLink,
  bookName,
  bookAuthor,
  description,
  bookLink,
}) => {
  return (
    <div className="flex flex-row justify-evenly border rounded-xl py-4">
      <a
        className="flex items-center hover:text-grey"
        href="https://github.com"
        target="_blank"
        rel="noreferrer"
      ></a>
      <div className="flex justify-center items-center  w-1/3">
        <Image
          src={imageUrl}
          alt={bookName}
          width={100}
          height={125}
          style={{ width: "auto", height: "auto" }} // Maintain aspect ratio
          className="justify-center items-center"
        />
      </div>
      <div className="flex flex-col justify-between space-y-2 text-grey w-2/3 px-2 max-md:px-6 text-left  md:text-center">
        <a
          className="text-yellow hover:text-grey3 hover:underline"
          href={bookLink}
        >
          {bookName}
        </a>
        <h4 className="text-sm text-grey2">{bookAuthor}</h4>
        <h6 className="text-xs text-grey">{description}</h6>
        <h4>
          <a
            href={notesLink}
            className="inline-block rounded text-yellow bg-background border-yellow hover:bg-grey3 hover:text-background hover:border-grey3 border px-4 py-1"
          >
            Notes Here
          </a>
        </h4>
      </div>
      <a
        className="flex items-center hover:text-grey text-xl"
        href="https://github.com"
        target="_blank"
        rel="noreferrer"
      ></a>
    </div>
  );
};

export default ReadingItem;
