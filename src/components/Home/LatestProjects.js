import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { AiOutlineArrowRight } from "react-icons/ai";
import ProjectCard from "../Projects/ProjectCards";
import { portfolioProjects } from "../../data/portfolioProjects";
import "../Projects/Projects.css";
import "./Home.css";

// How many cards show at each screen size: 2 below 992px, 3 up to 1199px, 4 from 1200px.
const visibility = ["", "", "d-none d-lg-block", "d-none d-xl-block"];

function LatestProjects() {
  const latest = portfolioProjects.slice(0, visibility.length);

  return (
    <Container fluid className="home-about-section home-latest-projects" id="latest-projects">
      <Container>
        <h1 className="project-heading" style={{ textAlign: "center" }}>
          Latest <strong className="purple">Projects</strong>
        </h1>
        <p className="serv-text">A few things I've built recently</p>

        <Row style={{ justifyContent: "center" }}>
          {latest.map((project, i) => (
            <Col
              key={project.id}
              xs={12}
              md={6}
              lg={4}
              xl={3}
              className={`project-card home-project-card ${visibility[i]}`}
            >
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

        <div className="home-latest-projects-cta">
          <Button variant="primary" size="lg" as={Link} to="/project">
            View All Projects &nbsp;<AiOutlineArrowRight />
          </Button>
        </div>
      </Container>
    </Container>
  );
}

export default LatestProjects;
