import { Project } from "types";

export const ProjectList: Project[] = [
  {
    title: "Redis - K/V Database",
    category: "Databases",
    tag: ["Systems"],
    description: `A simplified Redis-like in-memory data structure store, capable of supporting basic data structures such as strings, hashes, lists, sets, and more,
    with a command parser to interpret and execute basic Redis commands.`,
    technologies: ["C++", "Linux", "Data Structures", "Socket Programming"],
    imageSrc: "/redis2.webp",
    githubLink: "https://github.com/spicyfriedchicken/Redis",
  },
  {
    title: "Vector Database",
    category: "Databases",
    tag: ["Systems"],
    description: `A simplified VectorDB with cache-aligned nodes for HNSW-based indexing, embedded with a command parser to interpret and execute basic Milvus-like commands.`,
    technologies: [
      "C++",
      "Linux",
      "Search",
      "Data Structures",
      "Socket Programming",
    ],
    imageSrc: "/hnsw.webp",
    githubLink: "https://github.com/spicyfriedchicken/VectorDB",
  },
  {
    title: "Image Processing Library",
    category: "Library",
    tag: ["Graphics"],
    description: `Developed a modular image processing library in modern C++ with support for multithreading, parallelization and
    vectorization of core filters including blurs, tone adjustments, channel isolation, resizing, and morphological ops.`,
    technologies: ["C++", "stbi"],
    imageSrc: "/convolution.png",
    githubLink: "https://github.com/spicyfriedchicken/ImageLib",
  },
  // {
  //   title: "LiveStreamX [in progress]",
  //   category: "Systems",
  //   tag: ["Systems", "ML/AI"],
  //   description: `Implemented a fully GPU-residen real-time streaming pipeline using NVDEC → fused RGB conversion → TensorRT (FP16) → NVENC,
  //   minimizing PCIe and ultimately enabled adaptive bitrate streaming via LL-HLS / x265 with Cloudflare and edge CDN fan-out.`,
  //   technologies: [
  //     "C++",
  //     "NVENC",
  //     "NVDEC",
  //     "ffmpeg",
  //     "TensorRT",
  //     "PyTorch",
  //     "CloudFlare",
  //   ],
  //   imageSrc: "/SR.jpg",
  //   githubLink: "https://github.com/spicyfriedchicken/LiveStreamX",
  // },
  // {
  //   title: "MidiSearch [in progress]",
  //   category: "Systems",
  //   tag: ["Systems", "ML/AI"],
  //   description: `MidiSearch is a distributed, GPU-accelerated music recognition system that accepts incoming MIDI or audio clips, generates dense
  //   embeddings using a trained model, and performs real-time nearest neighbor search across a large corpus of classical music. Built for low-latency inference and high-accuracy retrieval, it enables music identification using short performance segments.`,
  //   technologies: [
  //     "C++",
  //     "ZeroMQ",
  //     "grpc",
  //     "FAISS",
  //     "ONNX",
  //     "Prometheus",
  //     "Grafana",
  //     "OpenTelemetry",
  //   ],
  //   imageSrc: "/midi.png",
  //   githubLink: "https://github.com/spicyfriedchicken/MidiSearch",
  // },
  {
    title: "Multithreaded Ray Tracer",
    category: "Graphics",
    tag: ["Graphics"],
    description: `A multithreaded ray tracer in C++ with advanced material modeling, and efficient data-structures.`,
    technologies: ["C++"],
    imageSrc: "/nvidiart.webp",
    // githubLink:
    //   "https://github.com/spicyfriedchicken/Multithreaded-Path-Tracer",
  },
  // {
  //   title: "Tiny Renderer",
  //   category: "Graphics",
  //   tag: ["Graphics"],
  //   description: `Built a software rasterizer from scratch in C++20 with physically based rendering support.
  //   Implemented core graphics features including perspective projection, view transformations, and material systems.
  //   Features include GLTF model loading, normal mapping, custom geometry primitives, and a full PBR shading pipeline with metallic-roughness workflow.`,
  //   technologies: ["C++", "Modern C++", "Computer Graphics", "GLTF", "PBR"],
  //   imageSrc: "/renderer.png",
  //   // githubLink: "https://github.com/spicyfriedchicken/PBRasterizer",
  // },
  {
    title: "Game Engine",
    category: "Graphics",
    tag: ["Graphics"],
    description: `Implemented a Zelda-like video game using C++, SDL2, and
    other graphics libraries including an exciting boss fight! Hoping to add multiplayer.`,
    technologies: ["C++", "SDL2", "OpenGL"],
    imageSrc: "/zelda.png",
    githubLink: "https://github.com/spicyfriedchicken/Dokutsu",
  },
  {
    title: "RISC-V 5-Stage Pipeline",
    category: "Systems",
    tag: ["Systems"],
    description: `Built a RISC-V CPU simulator with both single-stage and pipelined execution modes in C++.
    Implemented full instruction set support, hazard detection/forwarding, and detailed pipeline visualization with performance metrics tracking CPI and execution statistics.`,
    technologies: ["C++", "SDL2", "OpenGL"],
    imageSrc: "/risc.webp",
    // githubLink: "https://github.com/spicyfriedchicken/RISC-V",
  },
  // {
  //   title: "Hamkke",
  //   category: "Fullstack",
  //   tag: ["Misc, ML/AI"],
  //   description: `Designed and implemented a scalable (Twitter-like) social media platform leveraging a microservices architecture utilizing ElasticSearch for content discovery, Cassandra for data storage, and Neo4j for social graph management with a focus on eventual consistency and high availability.`,
  //   technologies: ["Go", "DyanmoDB", "Redis", "S3"],
  //   imageSrc: "/hamkke.png",
  //   githubLink: "https://github.com/spicyfriedchicken/Hamkke",
  // },
  {
    title: "Respiration Rate Detection",
    category: "Embedded Systems",
    tag: ["Systems"],
    description: `This project uses an STM324F and a Bosch BME680 680 sensor embedded within a clinical oxygen mask that will poll
     for respiration rate using temperature deviations in a closed chamber. If a patient stops breathing for over 5 seconds, the
     microcontroller will signal an alarm. `,
    technologies: ["C++", "STM32", "GPIO", "I2C", "RCC", "BME680"],
    imageSrc: "/stm32.webp",
    // githubLink:
    //   "https://github.com/spicyfriedchicken/Embedded-Mask---Respiration-Rate-Detection/tree/main",
  },
  {
    title: "Pneumonia Detection with the Shifted Window Transformer",
    category: "Deep Learning",
    tag: ["ML/AI"],
    description: ` Implemented the SwinV2-T transformer model on the Pneumonia dataset, leveraging its
    window-based window-based multi-head self-attention mechanism for the classification of Pneumonia. `,
    technologies: ["Python", "Pytorch", "Torchscript"],
    imageSrc: "/pneumonia.webp",
    // githubLink: "https://github.com/spicyfriedchicken/Pneumonia-SwinV2T",
  },
];
