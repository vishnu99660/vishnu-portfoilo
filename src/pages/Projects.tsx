import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";

const projectsData = [
  {
    title: "Banking Management System Website",
    description: "A secure banking application with authentication, account management, deposits, withdrawals, fund transfers, and transaction history using a modular REST API architecture.",
    image: "/images/projects/banking-dashboard.png",
    github: "https://github.com/vishnu99660/banking-management-system",
    demo: "https://luminous-energy-production-286a.up.railway.app",
    api: "",
    tags: ["Python", "FastAPI", "MySQL"],
  },
  {
    title: "AI Email Support System",
    description: "An AI-assisted customer email support platform with email categorization, draft reply generation, ticket tracking, and connected frontend and backend REST APIs.",
    image: "/images/projects/email-support.png",
    github: "https://github.com/vishnu99660/Ai-email-support-agent",
    demo: "https://ai-email-support-agent-three.vercel.app/",
    api: "https://ai-email-support-agent-1.onrender.com/",
    tags: ["Python", "FastAPI", "React", "MySQL"],
  },
  {
    title: "ML Student Marks Predictor",
    description: "A Streamlit machine learning application that predicts a student's marks from study hours and sleep hours, with a pass/fail result.",
    image: "/images/projects/ml-marks-predictor.png",
    github: "https://github.com/vishnu99660/ml-student-predictor",
    demo: "https://ml-student-predictor-tcdiudzpri3sappd9hfmn5.streamlit.app/",
    api: "",
    tags: ["Python", "Machine Learning", "Streamlit"],
  },
  {
    title: "Kestrel Returns Risk Scoring",
    description: "A pre-dispatch order risk dashboard that scores return risk from order and customer signals, explains key risk factors, and recommends actions such as customer confirmation.",
    image: "/images/projects/kestrel-returns-risk.png",
    github: "https://github.com/vishnu99660/kestrel-returns-risk",
    demo: "",
    api: "",
    tags: ["Python", "Machine Learning", "Risk Analysis", "Dashboard"],
  },
];

const Projects = () => {
  return (
    <div className="animate-fade-in space-y-8">
      <div className="border-b border-border pb-6">
        <p className="text-sm font-semibold text-primary mb-2">Software Engineering</p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-3">Projects</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Selected projects demonstrating database design, REST API development,
          full-stack engineering, and AI-assisted applications.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projectsData.map((project, index) => (
          <Card
            key={index}
            className="card-shadow hover:card-shadow-hover transition-all duration-200 hover:-translate-y-1 overflow-hidden group"
          >
            <div className="aspect-[16/10] bg-muted overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">{project.title}</CardTitle>
            </CardHeader>
            <CardContent className="pb-3">
              <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-xs font-medium rounded-full bg-primary/10 text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </CardContent>
            <CardFooter className="gap-2">
              <Button variant="outline" size="sm" asChild className="flex-1">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-1.5 h-4 w-4" />
                  GitHub
                </a>
              </Button>
              {project.demo && (
                <Button size="sm" asChild className="flex-1">
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-1.5 h-4 w-4" />
                    Demo
                  </a>
                </Button>
              )}
              {project.api && (
                <Button size="sm" variant="secondary" asChild className="flex-1">
                  <a href={project.api} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-1.5 h-4 w-4" />
                    API
                  </a>
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Projects;
