import { Project } from 'types'; 

export const ProjectList: Project[] = [
  {
    title: "Multithreaded Ray Tracer",
    category: "Graphics",
    tag: "Graphics",
    description: `A multithreaded ray tracer in C++ with advanced material modeling, and efficient data-structures.`,
    technologies: ["C++", "CUDA", "NVRTC"],
    imageSrc: "/nvidiart.webp",
    githubLink: "https://github.com/abreuery/Multithreaded-Path-Tracer",
  },
  {
    title: "Tiny Renderer",
    category: "Graphics",
    tag: "Graphics",
    description: `Built a software rasterizer from scratch in C++20 with physically based rendering support. 
    Implemented core graphics features including perspective projection, view transformations, and material systems. 
    Features include GLTF model loading, normal mapping, custom geometry primitives, and a full PBR shading pipeline with metallic-roughness workflow.`,
    technologies: ["C++", "Modern C++", "Computer Graphics", "GLTF", "PBR"],
    imageSrc: "/renderer.png",
    githubLink: "https://github.com/abreuery/PBRasterizer",
  },
  {
    title: "Zelda",
    category: "Graphics",
    tag: "Graphics",
    description: `Implemented a Zelda-like video game using C++, SDL2, and 
    other graphics libraries including an exciting boss fight! Hoping to add multiplayer.`,
    technologies: ["C++", "SDL2", "OpenGL"],
    imageSrc: "/zelda.png",
    githubLink: "https://github.com/abreuery/Zelda",
  },
  {
    title: "Gameboy Emulator",
    category: "Systems",
    tag: "Systems",
    description: `Built a cycle-accurate Game Boy emulator featuring complete CPU, PPU, and APU emulation. 
    Implemented authentic hardware behavior including multiple cartridge types, accurate timing, and save state functionality with debug visualization tools.`,
    technologies: ["C++", "SDL2", "Hardware Emulation", "Assembly"],    
    imageSrc: "/mario.png",
    githubLink: "https://github.com/abreuery/Gameboy",
  },
  {
    title: "RISC-V 5-Stage Pipeline",
    category: "Systems",
    tag: "Systems",
    description: `Built a RISC-V CPU simulator with both single-stage and pipelined execution modes in C++. 
    Implemented full instruction set support, hazard detection/forwarding, and detailed pipeline visualization with performance metrics tracking CPI and execution statistics.`,
    technologies: ["C++", "SDL2", "OpenGL"],
    imageSrc: "/risc.webp",
    githubLink: "https://github.com/abreuery/RISC-V",
  },
  {
    title: "FabledFungi API",
    category: "Fullstack",
    tag: "Web",
    description: `FabledFungi is a unique API hosted on AWS, designed to fetch random mushroom observations with a wealth of related metadata for each observation.
    `,
    technologies: ["Go", "DyanmoDB", "Redis", "S3"],
    imageSrc: "/fungi.webp",
    githubLink: "https://github.com/abreuery/FabledFungi?tab=readme-ov-file",
  },
  {
    title: "Hamkke",
    category: "Fullstack",
    tag: "Web",
    description: `Designed and implemented a scalable (Twitter-like) social media platform leveraging a microservices architecture utilizing ElasticSearch for content discovery, Cassandra for data storage, and Neo4j for social graph management with a focus on eventual consistency and high availability.`,
    technologies: ["Go", "DyanmoDB", "Redis", "S3"],
    imageSrc: "/hamkke.png",
    githubLink: "https://github.com/abreuery/FabledFungi?tab=readme-ov-file",
  },
  {
    title: "Apple Photos",
    category: "Deep Learning",
    tag: "ML/AI",
    description: `FabledFungi is a unique API hosted on AWS, designed to fetch random mushroom observations with a wealth of related metadata for each observation.
    `,
    technologies: ["Go", "DyanmoDB", "Redis", "S3"],
    imageSrc: "/applephotos.png",
    githubLink: "https://github.com/abreuery/FabledFungi?tab=readme-ov-file",
  },
  {
    title: "Respiration Rate Detection",
    category: "Embedded Systems",
    tag: "Systems",
    description: `This project uses an STM324F and a Bosch BME680 680 sensor embedded within a clinical oxygen mask that will poll
     for respiration rate using temperature deviations in a closed chamber. If a patient stops breathing for over 5 seconds, the 
     microcontroller will signal an alarm. `,
    technologies: ["C++", "STM32", "GPIO", "I2C", "RCC", "BME680"],
    imageSrc: "/stm32.webp",
    githubLink: "https://github.com/abreuery/Embedded-Mask---Respiration-Rate-Detection/tree/main",
  },
  {
    title: "Redis - K/V Database",
    category: "Databases",
    tag: "Systems",
    description: `A simplified Redis-like in-memory data structure store, capable of supporting basic data structures such as strings, hashes, lists, sets, and more,
    with a command parser to interpret and execute basic Redis commands and persistence to save and load data from disk to retain data across sessions.`,
    technologies: ["C++"],
    imageSrc: "/redis2.webp",
    githubLink: "https://github.com/abreuery/K-V-Store",
  },
  {
    title: "Upscaling the Dense Residual Connection Transformer",
    category: "Deep Learning",
    tag: "ML/AI",
    description: ` Improving DRCT 4x super-resolution model stability through post-normalization, cosine attention, and log-spaced continuous position bias. `,
    technologies: ["Python", "Pytorch", "WandB", "ONNX", "CUDA", "MLFlow", "SageMaker", "Torchscript"],
    imageSrc: "/DRCT4.webp",
    githubLink: "https://github.com/abreuery/hpml_final",
  },
  {
    title: "Pneumonia Detection with the Shifted Window Transformer",
    category: "Deep Learning",
    tag: "ML/AI",
    description: ` Implemented the SwinV2-T transformer model on the Pneumonia dataset, leveraging its
    window-based window-based multi-head self-attention mechanism for the classification of Pneumonia. `,
    technologies: ["Python", "Pytorch", "Torchscript"],
    imageSrc: "/pneumonia.webp",
    githubLink: "https://github.com/abreuery/Pneumonia-SwinV2T",
  },

  
];