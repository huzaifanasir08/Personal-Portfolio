import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import { portfolioProjects } from "../../data/portfolioProjects";
import "./Projects.css";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container className="project-section-con">
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {portfolioProjects.map((project) => (
            <Col md={6} lg={4} className="project-card" key={project.id}>
              <ProjectCard
                imgPath={project.image}
                isOnDemand={project.isOnDemand}
                title={project.title}
                description={project.description}
                previewUrl={project.previewUrl}
                caseStudyUrl={project.caseStudyUrl}
                blogLink={project.blogLink}
                ghLink={project.gitLink}
              />
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
