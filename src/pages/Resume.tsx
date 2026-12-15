import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Briefcase, Building2 } from "lucide-react";

const educationData = [
  {
    degree: "B.Tech - Artificial Intelligence",
    institution: "Sri Venkateswara College of Engineering & Technology, Chittoor",
    year: "2024 - 2027",
    description: "CGPA: 7.9",
  },
  {
    degree: "Diploma",
    institution: "St. Mary's Group of Institutions, Guntur",
    year: "2021 - 2024",
    description: "CGPA: 8.0",
  },
  {
    degree: "SSC (10th)",
    institution: "BSR Municipal High School, Dharmavaram",
    year: "Completed",
    description: "CGPA: 8.0",
  },
];

const experienceData = [
  {
    title: "Research Intern",
    company: "VLSI Technology",
    year: "May 2026 - June 2026",
    description: "Gained practical exposure to semiconductor and VLSI design concepts, collaborated on technical assignments and engineering documentation, and strengthened analytical and problem-solving skills.",
  },
];

const Resume = () => {
  return (
    <div className="animate-fade-in space-y-8">
      <div className="border-b border-border pb-6">
        <p className="text-sm font-semibold text-primary mb-2">Background</p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-3">Resume</h1>
        <p className="text-lg text-muted-foreground">Education, practical experience, and core technical capabilities.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left Column - Education */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-primary/10">
              <GraduationCap className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">Education</h2>
          </div>

          <div className="space-y-4">
            {educationData.map((edu, index) => (
              <Card key={index} className="card-shadow hover:card-shadow-hover transition-shadow duration-200">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg">{edu.degree}</CardTitle>
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                      {edu.year}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-medium text-muted-foreground mb-1">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground">{edu.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

        </div>

        {/* Right Column - Experience */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-primary/10">
              <Briefcase className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">Experience</h2>
          </div>

          <div className="space-y-4">
            {experienceData.map((exp, index) => (
              <Card key={index} className="card-shadow hover:card-shadow-hover transition-shadow duration-200">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg">{exp.title}</CardTitle>
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                      {exp.year}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <p className="text-sm font-medium text-muted-foreground">{exp.company}</p>
                  </div>
                  <p className="text-sm text-muted-foreground">{exp.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Skills Summary */}
          <div className="mt-8">
            <Card className="card-shadow bg-gradient-to-br from-primary/5 to-accent/5">
              <CardContent className="pt-6">
                <h3 className="font-semibold text-foreground mb-3">Key Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {["Python", "Machine Learning", "JavaScript", "React", "SQL"].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-card text-foreground border border-border"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resume;
