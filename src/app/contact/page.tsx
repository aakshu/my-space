import { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getContent } from "@/lib/mdx";
import { ContactMeta } from "@/lib/types";

export const metadata: Metadata = {
  title: "Contact | Aakshu",
  description: "Get in touch with me",
};

export default function ContactPage() {
  const { content, meta } = getContent<ContactMeta>("contact");

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-2xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight">{meta.title}</h1>
          <p className="text-lg text-muted-foreground">
            {content}
          </p>
        </div>

        {/* Contact Info */}
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Email */}
            <div className="flex items-center space-x-4">
              <div className="flex h-10 w-10 items-center justify-center bg-primary/10 border-2 border-border">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Email</p>
                <a
                  href={`mailto:${meta.email}`}
                  className="text-foreground hover:text-accent transition-colors"
                >
                  {meta.email}
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center space-x-4">
              <div className="flex h-10 w-10 items-center justify-center bg-primary/10 border-2 border-border">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Location</p>
                <p className="text-foreground">{meta.location}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Social Links */}
        <Card>
          <CardHeader>
            <CardTitle>Connect with Me</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              {meta.socials.github && (
                <Button variant="outline" asChild>
                  <a
                    href={meta.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub className="mr-2 h-4 w-4" />
                    GitHub
                  </a>
                </Button>
              )}
              {meta.socials.linkedin && (
                <Button variant="outline" asChild>
                  <a
                    href={meta.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaLinkedin className="mr-2 h-4 w-4" />
                    LinkedIn
                  </a>
                </Button>
              )}
              {meta.socials.twitter && (
                <Button variant="outline" asChild>
                  <a
                    href={meta.socials.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaXTwitter className="mr-2 h-4 w-4" />
                    X (Twitter)
                  </a>
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="text-center">
          <Button size="lg" asChild>
            <a href={`mailto:${meta.email}`}>
              <Mail className="mr-2 h-4 w-4" />
              Send me an Email
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
