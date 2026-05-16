import { Metadata } from "next";
import { Briefcase, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getContent } from "@/lib/mdx";
import { ExperienceMeta } from "@/lib/types";

export const metadata: Metadata = {
  title: "Experience | Aakshu",
  description: "My professional experience and career journey",
};

export default function ExperiencePage() {
  const { content, meta } = getContent<ExperienceMeta>("experience");

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-bold tracking-tight">{meta.title}</h1>
            <Button variant="secondary" size="sm" asChild>
              <a href="/resume.pdf" download>
                <Download className="mr-2 h-4 w-4" />
                Resume
              </a>
            </Button>
          </div>
          <p className="text-lg text-muted-foreground">
            {content}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative space-y-8">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border hidden md:block" />

          {meta.jobs.map((job, index) => (
            <div key={index} className="relative md:pl-12">
              {/* Timeline dot - pixel style */}
              <div className="absolute left-0 top-6 hidden md:flex h-8 w-8 items-center justify-center bg-primary text-primary-foreground border-2 border-foreground">
                <Briefcase className="h-4 w-4" />
              </div>

              <Card>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <CardTitle className="text-xl">{job.role}</CardTitle>
                      <p className="text-lg text-primary">{job.company}</p>
                    </div>
                    <span className="text-sm text-muted-foreground whitespace-nowrap">
                      {job.period}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{job.description}</p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    {job.highlights.map((highlight, i) => (
                      <li key={i}>{highlight}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
