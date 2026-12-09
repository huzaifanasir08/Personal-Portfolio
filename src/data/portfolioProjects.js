import { getProjects } from "./projects";
import inventoryImg from "../Assets/Projects/inventory.png";
import contentScraperImg from "../Assets/Projects/contentScraper.png";
import rainPredictionImg from "../Assets/Projects/rainPridiction.png";
import webChangesDetectorImg from "../Assets/Projects/webchangesdetector.png";

// GitHub links for the projects that have a live preview. "#" is a placeholder:
// the card shows a GitHub button that does nothing until a real URL goes here.
export const gitLinks = {
  tayznfit: "#",
  equimanage: "#",
  "smart-ledger": "#",
  "buzzpulse-poster": "#",
  "talha-traders": "#",
  "privacy-shield": "#",
  "mazher-land-records": "#",
};

export function gitLinkFor(id) {
  return gitLinks[id] || "#";
}

// Projects with a live preview (/preview/:id) and a case study (/project/:id).
const previewProjects = getProjects("en").map((project) => ({
  id: project.id,
  title: project.title,
  description: project.summary,
  image: project.image,
  previewUrl: project.previewUrl,
  caseStudyUrl: `/project/${project.id}`,
  gitLink: gitLinkFor(project.id),
  isOnDemand: true,
}));

// Earlier projects, without a live preview.
const otherProjects = [
  {
    id: "smart-leatherdyebot",
    title: "Smart LeatherDyeBot",
    description:
      "AI-based color matching system for leather dyeing, an intelligent solution that tackles the long-standing headache of leather tanneries struggling with color accuracy for leather dye. It removes manual guesswork, cuts labor costs and time, and delivers faster, more precise results with superior accuracy.",
    image: "https://huzaifanasir.pythonanywhere.com/static/assets/smartleatherdyebot.png",
    blogLink: "https://muhammad-huzaifanasir.blogspot.com/2025/11/smart-leatherdyebot.html",
    gitLink: "https://github.com/huzaifanasir08/Smart-LeatherDyeBot-Frontend",
    isOnDemand: true,
  },
  {
    id: "inventory-management",
    title: "Inventory Management",
    description:
      "A full-stack inventory management website designed to track, manage, and analyze stock levels in real time. It provides automated restocking alerts, sales tracking, and insightful reports to help businesses optimize operations, reduce waste, improve efficiency, and enhance decision-making with data-driven insights.",
    image: inventoryImg,
    blogLink: "https://muhammad-huzaifanasir.blogspot.com/2025/11/inventory-management-system.html",
    gitLink: "https://github.com/huzaifanasir08/Inventory-Management-System",
    isOnDemand: true,
  },
  {
    id: "website-dynamic-content-scraper",
    title: "Website Dynamic Content Scraper",
    description:
      "Designed to efficiently extract data from any website using Crawl4AI, a powerful web crawling tool. It supports dynamic content fetching, integrated celery for task management, and offers modular, user-friendly code. Ideal for developers seeking quick and customizable web scraping solutions.",
    image: contentScraperImg,
    blogLink: "https://muhammad-huzaifanasir.blogspot.com/2025/11/website-dynamic-content-scraper.html",
    gitLink: "https://github.com/huzaifanasir08/Website-Dynamic-Content-Scraper",
  },
  {
    id: "rain-prediction-model",
    title: "Rain Prediction Model",
    description:
      "A Prediction Model using machine learning and real-time weather data. Using a Random Forest Classifier to predict whether it will rain tomorrow based on historical weather data. The model is trained on the Australian weather dataset and considers key weather features like temperature, humidity, and wind speed.",
    image: rainPredictionImg,
    blogLink: "https://muhammad-huzaifanasir.blogspot.com/2025/11/rain-pridiction-model.html",
    gitLink: "https://github.com/huzaifanasir08/Rain-Pridiction",
  },
  {
    id: "web-changes-detector",
    title: "Web Changes Detector",
    description:
      "Monitor your website's integrity with automated alerts for unauthorized changes. By getting HTML content and comparing it over time, this system ensures originality. It features asynchronous crawling, automated checks, and email notifications for detected modifications—keeping you informed effortlessly.",
    image: webChangesDetectorImg,
    blogLink: "https://muhammad-huzaifanasir.blogspot.com/2025/11/web-changes-detector.html",
    gitLink: "https://github.com/huzaifanasir08/Web-Changes-Detector",
  },
];

export const portfolioProjects = [...previewProjects, ...otherProjects];
