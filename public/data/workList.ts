// public/data/workExperienceList.ts

export const workList = [
  {
    companyLogo: '/sonara_logo.svg',
    title: 'Machine Learning Engineering Intern',
    company: 'Sonara',
    date: 'Sep 2024 – Dec 2024',
    location: 'New York, NY',
    description: [
      'Architected several scalable AWS-based audio-processing APIs using ECS Fargate, SQS, and Step Functions with Golang.',
      'Optimized DSP algorithms, including filters, EQ, reverb, and compression, using C++/MATLAB and ffmpeg for real-time audio processing.',
      'Enhanced computational efficiency and performance to achieve high-quality sound.'
    ],
    technologies: ['Python', 'Go', 'Pytorch', "ONNX", "TensorRT", "AWS", "Kubernetes"],
    color: '#B4CAF0'
  },
  {
    companyLogo: '/visentra.svg',
    title: 'Machine Learning Engineering Intern',
    company: 'Visentra',
    date: 'Jan 2024 - May 2024',
    location: 'New York, NY',
    description: [
      'Architected an image & video processing pipeline using AWS Lambda, Step Functions, and EventBridge with Golang.',
      "Implemented a dual-mode video super-resolution system using AWS: (1) AWS Batch with GPU instances for immediate processing, and (2) Amazon SQS with Spot Instances and Kubernetes for cost-effective queued processing.",
      "Deployed super-resolution and frame-interpolation models on AWS SageMaker under an EKS-managed inference service with ONNX Runtime, scaling requests dynamically via an API-driven workflow that improved throughput by 2.2x."
    ],
    technologies: ['Python', 'Go', 'Pytorch', "ONNX", "TensorRT", "AWS", "KubeFlow", "WandB", "Kubernetes", "Docker"],
    color: '#D4B4EE'
  }
];