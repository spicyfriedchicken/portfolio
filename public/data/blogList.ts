export interface Blog {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  date: string;
  slug: string;
}

export const blogList: Blog[] = [
  {
    title: "Building a Neural Network from Scratch - Draft",
    category: "ML/AI",
    description:
      "Building MNIST from scratch means implementing a neural network step by step—handling data loading, forward and backward propagation, and training without high-level frameworks.",
    technologies: ["C++", "CUDA"],
    date: "January 1st, 2024",
    slug: "mnist",
  },
];
