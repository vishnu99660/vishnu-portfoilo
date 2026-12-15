import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const skillGroups = [
  { title: "Programming", skills: ["Python", "Java", "SQL", "JavaScript"] },
  { title: "Backend & API", skills: ["FastAPI", "Flask", "REST APIs", "API Integration"] },
  { title: "Frontend", skills: ["React", "HTML", "CSS"] },
  { title: "Databases", skills: ["MySQL", "DBMS", "Database Design"] },
  { title: "AI & Machine Learning", skills: ["Machine Learning", "LLM Applications", "Data Analysis"] },
  { title: "Computer Science", skills: ["Data Structures & Algorithms", "OOP", "Operating Systems", "Computer Networks"] },
  { title: "Development Tools", skills: ["Git", "GitHub", "VS Code", "Postman"] },
  { title: "Professional Skills", skills: ["Problem Solving", "Technical Documentation", "Team Collaboration"] },
];

const Skills = () => {
  return (
    <div className="animate-fade-in space-y-8">
      <div className="border-b border-border pb-6">
        <p className="text-sm font-semibold text-primary mb-2">Engineering capabilities</p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-3">Skills</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">A structured overview of the technologies and core concepts used to build software and AI systems.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillGroups.map((group) => (
          <Card key={group.title} className="card-shadow border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">{group.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {group.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {skill}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Skills;
