/** Wins and recognition, newest first. Each fact is from the resume or ventures data. */
export interface Award {
  title: string;
  event: string;
  year: string;
  body: string;
  image?: { src: string; alt: string };
  link?: { label: string; url: string };
}

export const awards: Award[] = [
  {
    title: "Winner",
    event: "DaVinci Hackathon",
    year: "",
    body: "Won with IDRAK, an AI guidance system that catches packing errors on warehouse lines. It became the startup I co-founded.",
    link: { label: "Devpost", url: "https://devpost.com/software/idrak" },
  },
  {
    title: "Research Award",
    event: "CMS Undergraduate Research Symposium",
    year: "2025",
    body: "Recognised for my poster comparing quantum key distribution with NIST's post-quantum algorithms.",
    image: {
      src: "/images/research-presentation.jpg",
      alt: "Zuhair presenting his research at a chalkboard",
    },
  },
  {
    title: "3rd Overall",
    event: "Qiskit Fall Fest @ UofT",
    year: "2025",
    body: "Built a hybrid quantum-classical learning model in 24 hours, out of 30+ teams.",
    link: { label: "GitHub", url: "https://github.com/zuhair-mzk/utqc-qlearn-25-26" },
  },
  {
    title: "Merit Scholarship",
    event: "UofT Scholar Award",
    year: "",
    body: "$7,500 merit scholarship (top 3%).",
  },
  {
    title: "Princess Diana Award",
    event: "The Defy Organization",
    year: "2019 – 2022",
    body: "Awarded for co-founding a social impact organisation that reached 2,000+ people across 5 countries.",
  },
  {
    title: "Champions",
    event: "Interhouse Basketball",
    year: "",
    body: "Off the keyboard, on the court.",
    image: {
      src: "/images/basketball.jpg",
      alt: "Zuhair holding the interhouse basketball championship trophy",
    },
  },
];
