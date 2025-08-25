export const ResearchList = [
  {
    companyLogo: "/nagoya_white.svg",
    title: "Machine Learning Research Intern",
    company: "Nagoya University, Signal Processing Lab",
    date: "May 2024 – Aug 2024",
    location: "Nagoya, Japan",
    description: [
      "Investigated super resolution model DRCT’s limitations and identified potential bottlenecks for deeper architectures; proposed modifications inspired by SwinV2, including cosine attention, post-normalization, and continuous log-space relative bias.",
      "Implemented and trained modified architectures on the DIV2K dataset using PyTorch with mixed-precision training, cosine learning rate scheduling, and distributed data parallelism (A100); validated across 2×/4× upscaling benchmarks with PSNR.",
      "Built comprehensive ablation framework with automated benchmarking across 5 model variants to evaluate the trade-offs between architectural complexity and output fidelity, revealing 28.2 - 28.6 PSNR variance with 25% less memory overhead",
    ],
    technologies: ["Python", "Pytorch,"],
    color: "#B4EECB",
  },
  {
    companyLogo: "/bu.png",
    title: "Biochemistry Computational Research",
    company: "Innovation Technologies Complex, Catalysis Lab",
    date: "Feb 2019 – Apr 2020",
    location: "New York, NY",
    description: [
      "Developed molecular dynamics simulations in Python/C++ to model Sonic Hedgehog Protein (SHH) self-catalyzing cholesterolysis, analyzing free energy landscapes and reaction pathways to understand catalytic efficiency",
      "Implemented reproducible computational workflows integrating docking, QM/MM calculations, and custom visualization scripts to quantify cholesterol–protein interactions and validate hypotheses against experimental kinetics data",
    ],
    technologies: ["Python", "SQL", "PyMOL", "Seaborn", "GROMACS", "NAMD"],
    color: "#B4EECB",
  },
];
