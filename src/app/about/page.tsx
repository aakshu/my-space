import { Metadata } from "next";
import { MapPin, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getContent } from "@/lib/mdx";
import { AboutMeta } from "@/lib/types";

export const metadata: Metadata = {
  title: "About | Aakshu",
  description: "Learn more about me, my background, and my interests",
};

export default function AboutPage() {
  const { content, meta } = getContent<AboutMeta>("about");

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">{meta.title}</h1>
          <div className="flex items-center justify-between">
            <div className="flex items-center text-muted-foreground">
              <MapPin className="h-4 w-4 mr-2" />
              <span>{meta.location}</span>
            </div>
            <Button variant="secondary" size="sm" asChild>
              <a href="/resume.pdf" download>
                <Download className="mr-2 h-4 w-4" />
                Resume
              </a>
            </Button>
          </div>
        </div>

        {/* Bio from MDX content */}
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">
            {content}
          </p>
        </div>

        <Separator />

        {/* Skills */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Skills & Technologies</h2>
          <div className="flex flex-wrap gap-2">
            {meta.skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="text-sm py-1 px-3">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        <Separator />

        {/* Education */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Education</h2>
          <div className="space-y-4">
            {meta.education.map((edu, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{edu.degree}</CardTitle>
                  <p className="text-muted-foreground">{edu.institution}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{edu.period}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Separator />

        {/* Hobbies */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Hobbies & Interests</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {meta.hobbies.map((hobby, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{hobby.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{hobby.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
