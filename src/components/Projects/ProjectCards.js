import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";
import { BsGithub } from "react-icons/bs";
import { CgWebsite } from "react-icons/cg";
import { FiExternalLink } from "react-icons/fi";
import { HiOutlineDocumentText } from "react-icons/hi";

// "#" (or no link) marks a placeholder: the button shows but does nothing.
export function isPlaceholder(link) {
  return !link || link === "#";
}

export function GithubButton({ href, ...rest }) {
  const placeholder = isPlaceholder(href);
  return (
    <Button
      variant="primary"
      href={placeholder ? "#" : href}
      target={placeholder ? undefined : "_blank"}
      rel={placeholder ? undefined : "noopener noreferrer"}
      onClick={placeholder ? (e) => e.preventDefault() : undefined}
      title={placeholder ? "GitHub link coming soon" : "View on GitHub"}
      {...rest}
    >
      <BsGithub /> &nbsp;GitHub
    </Button>
  );
}

function ProjectCards(props) {
  return (
    <div className="project-card-wrap">
      <Card className="project-card-view">
        {props.isOnDemand && <span className="project-tag">Prime</span>}
        <Card.Img
          variant="top"
          src={props.imgPath}
          alt={props.title}
          className={`project-card-img${props.previewUrl ? " project-card-screenshot" : ""}`}
        />
        <Card.Body className="project-card-body">
          <Card.Title className="project-card-title" title={props.title}>
            {props.title}
          </Card.Title>
          <Card.Text className="project-card-text" title={props.description}>
            {props.description}
          </Card.Text>

          <div className="project-card-buttons">
            {props.previewUrl && (
              <Button
                variant="primary"
                href={props.previewUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FiExternalLink /> &nbsp;Live Preview
              </Button>
            )}
            {props.caseStudyUrl && (
              <Button variant="primary" as={Link} to={props.caseStudyUrl}>
                <HiOutlineDocumentText /> &nbsp;Case Study
              </Button>
            )}
            {props.blogLink && (
              <Button
                variant="primary"
                href={props.blogLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <CgWebsite /> &nbsp;Details
              </Button>
            )}
            <GithubButton href={props.ghLink} />
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}
export default ProjectCards;
