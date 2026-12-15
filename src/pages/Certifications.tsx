import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "VLSI Technology Internship",
    issuer: "VLSI Technology",
    category: "Internship",
    file: "/certifications/VLSI-certificate.pdf",
  },
  {
    title: "AI/ML Internship",
    issuer: "QSkill",
    category: "Internship",
    file: "/certifications/qskill-ai-ml-internship.pdf",
  },
  {
    title: "Teaching Agentic AI: Faculty Toolkit",
    issuer: "Adobe Learning Manager / SkillsBuild",
    category: "AI",
    file: "/certifications/teaching-agentic-ai.pdf",
  },
  {
    title: "Naukri Campus Participation",
    issuer: "Naukri Campus",
    category: "Participation",
    file: "/certifications/naukri-campus.pdf",
  },
];

const Certifications = () => {
  return (
    <div className="animate-fade-in space-y-8">
      <div className="border-b border-border pb-6">
        <p className="text-sm font-semibold text-primary mb-2">Credentials</p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-3">
          Certifications
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Professional learning, technical certifications, and internship credentials.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full text-left">
          <thead className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="p-4">Certification</th>
              <th className="p-4">Category</th>
              <th className="p-4">Issuer</th>
              <th className="p-4 text-right">View</th>
            </tr>
          </thead>
          <tbody>
        {certifications.map((certificate) => (
            <tr key={certificate.title} className="border-b border-border last:border-0">
              <td className="p-4 font-semibold">{certificate.title}</td>
              <td className="p-4 text-sm text-muted-foreground">{certificate.category}</td>
              <td className="p-4 text-sm text-muted-foreground">{certificate.issuer}</td>
              <td className="p-4 text-right">
              <Button variant="outline" size="sm" asChild>
                <a href={certificate.file} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Open
                </a>
              </Button>
              </td>
            </tr>
        ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Certifications;
