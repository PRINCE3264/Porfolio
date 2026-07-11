require("dotenv").config();
const connectDB = require("../config/db");
const Project = require("../models/Project");

const seedProjects = async () => {
  try {
    await connectDB();

    const dummyProjects = [
      {
        title: "Secure Authenticator",
        description: "A secure authentication system with MFA support and session management.",
        tech: "React, Node.js, Express, MongoDB",
        github: "https://github.com",
        demo: "https://demo.com",
        category: "Web Development",
        image: "https://res.cloudinary.com/dv7l6cbko/image/upload/v1/dummy/auth",
        featured: true,
      },
      {
        title: "E-Commerce Cloth Shop",
        description: "Discover the latest fashion for men, women, and kids at our online clothing store.",
        tech: "React js, Node js, MongoDB",
        github: "https://github.com",
        demo: "https://demo.com",
        category: "Web Development",
        image: "https://res.cloudinary.com/dv7l6cbko/image/upload/v1/dummy/ecommerce",
        featured: true,
      },
      {
        title: "DevOps Dashboard",
        description: "A centralized dashboard to monitor CI/CD pipelines, server health, and deployments.",
        tech: "React, Docker, Kubernetes, AWS",
        github: "https://github.com",
        demo: "https://demo.com",
        category: "DevOps",
        image: "https://res.cloudinary.com/dv7l6cbko/image/upload/v1/dummy/devops",
        featured: true,
      }
    ];

    await Project.insertMany(dummyProjects);
    console.log("Successfully seeded 3 dummy projects!");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedProjects();
