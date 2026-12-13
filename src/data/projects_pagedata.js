import capcurate_cover from "../assets/project-resources/capcurate-cover.png";
import contract_ai_cover from "../assets/project-resources/contract-ai-cover.png";
import ivy_bridge_cover from "../assets/project-resources/ivy-bridge-cover.png";
import joulebug_cover from "../assets/project-resources/joulebug-cover.png";
import miluma_cover from "../assets/project-resources/miluma-cover.png";
import order_book_sim_cover from "../assets/project-resources/order-book-sim-cover.png";
import raider_rumble_cover from "../assets/project-resources/raider-rumble-cover.png";
import raytheon_cover from "../assets/project-resources/raytheon-cover.png";
import { react_tag, javascript_tag, springboot_tag, typescript_tag, java_tag, python_tag, kafka_tag, reactnative_tag, postgres_tag, wordpress_tag, docker_tag, nextjs_tag, fastapi_tag, expo_tag } from "./tags.js";

export const workProjectKeys = ["raytheon-project", "contract-ai", "joulebug", "miluma"];
export const workProjectsData = {
    "raytheon-project": {
        title: "Raytheon Project",
        description: "Customizing Windchill PDM",
        image: raytheon_cover,
        imageLink: "/projects/raytheon",
        website: "https://www.raytheon.com/",
        tags: [java_tag, springboot_tag]
    },
    "contract-ai": {
        title: "Contract AI",
        description: "Modern Website Redesign",
        image: contract_ai_cover,
        imageLink: "/projects/contract-ai",
        website: "https://www.contract-ai.com/",
        tags: [wordpress_tag, react_tag, typescript_tag]
    },
    "joulebug": {
        title: "Joulebug",
        description: "Gamified ESG Application",
        image: joulebug_cover,
        imageLink: "/projects/joulebug",
        website: "https://www.joulebug.com/",
        tags: [react_tag, reactnative_tag]
    },
    "miluma": {
        title: "MiLuma",
        description: "Puerto Rico Energy Portal",
        image: miluma_cover,
        imageLink: "/projects/miluma",
        website: "https://miluma.lumapr.com/login",
        tags: [react_tag, springboot_tag, postgres_tag]
    },
}

export const personalProjectKeys = ["ivy-bridge-society", "order-book-sim", "cap-curate", "raider-rumble-game"];
export const personalProjectsData = {
    "ivy-bridge-society": {
        title: "Ivy Bridge Society",
        description: "Full-Stack Ed-Tech Platform",
        image: ivy_bridge_cover,
        imageLink: "/projects/ivy-bridge-society",
        website: "https://www.ivybridgesociety.com",
        tags: [nextjs_tag, fastapi_tag, postgres_tag, expo_tag, docker_tag]
    },
    "order-book-sim": {
        title: "Order Book Sim",
        description: "High throughput event kafka practice",
        image: order_book_sim_cover,
        imageLink: "/projects/order-book-sim",
        repo: "https://github.com/LeoAscenzi/order-book-sim",
        tags: [python_tag, kafka_tag, typescript_tag]
    },
    "cap-curate": {
        title: "CapCurate",
        description: "AI Powered Video Clip Finder",
        image: capcurate_cover,
        imageLink: "/projects/cap-curate",
        repo: "https://github.com/LeoAscenzi/cap-curate-backend",
        tags: [python_tag]
    },
    "raider-rumble-game": {
        title: "Raider Rumble",
        description: "ThreeJS Web Game - Colgate University",
        image: raider_rumble_cover,
        imageLink: "/projects/raider-rumble-game",
        repo: "https://github.com/LeoAscenzi/RaiderRumbleGame/",
        website: "https://LeoAscenzi.github.io/RaiderRumbleGame/",
        tags: [javascript_tag]
    }
};
