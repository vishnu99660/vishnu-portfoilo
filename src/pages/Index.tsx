import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Download, ArrowRight, MapPin, BriefcaseBusiness } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="animate-fade-in">
      <div className="grid lg:grid-cols-[1fr_260px] items-center gap-10 mb-14 py-4">
        <div className="space-y-6">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-3 py-1.5 rounded-full">
            <BriefcaseBusiness className="h-4 w-4" />
            Open to AI and software opportunities
          </p>
          <div>
            <p className="text-muted-foreground mb-2">Hi there, I am</p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-3">
              Pappuleti Vishnu
            </h1>
            <p className="text-2xl md:text-3xl font-semibold text-primary">
              AI Engineer & Full-Stack Developer
            </p>
          </div>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
            Final-year B.Tech student specializing in Artificial Intelligence and Machine Learning.
            I build RESTful web applications and database-driven systems with Python, FastAPI,
            React, MySQL, and machine learning tools.
          </p>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" /> Dharmavaram, India
          </p>
          
          <div className="flex flex-wrap gap-4">
  <Button size="lg" asChild className="hover-lift rounded-full">
    <a
      href="/resume/Vishnu_CV.pdf"
      download
      target="_blank"
      rel="noopener noreferrer"
    >
      <Download className="mr-2 h-5 w-5" />
      Download CV
    </a>
  </Button>
            <Button size="lg" variant="outline" asChild className="hover-lift rounded-full">
              <Link to="/projects">
                View Projects
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
        
        <div className="flex justify-center">
         <Avatar className="h-52 w-52 lg:h-60 lg:w-60 ring-8 ring-primary/10 shadow-2xl">
  <AvatarImage 
    src="/images/profile.jpeg" 
    alt="Vishnu Profile"
    className="object-cover object-center"
  />
  <AvatarFallback className="text-4xl font-bold bg-gradient-to-br from-primary to-purple-500 text-white">
    Vishnu
  </AvatarFallback>
</Avatar>

        </div>
      </div>

      <section className="mb-14">
        <div className="flex items-end justify-between mb-5">
          <div>
            <p className="text-sm font-semibold text-primary mb-1">Selected work</p>
            <h2 className="text-2xl md:text-3xl font-bold">Featured Projects</h2>
          </div>
          <Link to="/projects" className="text-sm font-semibold text-primary hover:underline">View all projects →</Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            ["Banking Management System", "Secure account management, transactions, authentication, and modular REST APIs.", "Python · FastAPI · MySQL"],
            ["AI Email Support System", "AI-assisted email categorization, reply drafting, and ticket tracking.", "Python · FastAPI · React · MySQL"],
            ["ML Student Marks Predictor", "Machine learning predictions for student marks from study and sleep data.", "Python · Machine Learning · Streamlit"],
            ["Kestrel Returns Risk Scoring", "Pre-dispatch order risk scoring with explanations and recommended actions.", "Python · Machine Learning · Risk Analysis"],
          ].map(([title, description, stack]) => (
            <Link key={title} to="/projects" className="group rounded-2xl border border-border bg-card p-6 card-shadow hover:card-shadow-hover transition-all">
              <p className="text-xs font-semibold text-primary mb-3">{stack}</p>
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
            </Link>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
        {[
          { label: "Projects", value: "4" },
          { label: "Internships", value: "1" },
          { label: "Technologies", value: "12+" },
          { label: "CGPA", value: "7.9" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-card rounded-xl p-6 text-center card-shadow hover:card-shadow-hover transition-shadow duration-200"
          >
            <p className="text-3xl font-bold text-primary mb-1">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Index;
