import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    title: "Gemini Clone",
    category: "AI Full Stack Platform",
    tools: "React.js, Node.js, Docker, Kubernetes, GitHub Actions CI/CD",
    description: "Built full-stack AI platform supporting 100+ concurrent users. Orchestrated via K8s, reduced deployment time by 70% with CI/CD. Integrated real-time monitoring.",
    image: "/images/gemini_clone.png",
  },
  {
    title: "Emergency Response",
    category: "Geospatial Dashboard",
    tools: "MERN Stack, Leaflet.js, REST APIs, severity AI",
    description: "Developed geospatial incident tracking system, cutting response times by 40%. Scalable RESTful APIs with sub-200ms optimized MongoDB queries.",
    image: "/images/emergency_dashboard.png",
  },
  {
    title: "Chotu AI Voice Assistant",
    category: "Java Voice Assistant",
    tools: "Java, Voice Recognition API, NLP, Weather/Search APIs",
    description: "Built modular voice assistant with NLP and async execution, achieving 30% faster response times. Extensible reminder and search integration.",
    image: "/images/chotu_ai.png",
  }
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      if (box.length === 0) return;
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`, // Use actual scroll width
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    // Clean up (optional, good practice)
    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
                <p style={{ marginTop: "12px", fontSize: "14px", lineHeight: "1.5", color: "#b3b3b3" }}>
                  {project.description}
                </p>
              </div>
              <WorkImage image={project.image} alt={project.title} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
