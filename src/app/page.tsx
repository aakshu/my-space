import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { getContent } from "@/lib/mdx";
import { HomeMeta } from "@/lib/types";
import { ProfilePicture } from "@/components/profile-picture";
import { DinoGame } from "@/components/dino-game";

export default function Home() {
  const { meta } = getContent<HomeMeta>("home");

  return (
    <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
      <div className="flex flex-col items-center text-center space-y-8">
        {/* Profile Picture */}
        <ProfilePicture />

        {/* Hero Section */}
        <div className="space-y-6 max-w-3xl">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">
            &gt; PRESS START
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            Hi, I&apos;m{" "}
            <span className="text-primary">{meta.name}</span>
          </h1>
          <p className="text-lg text-muted-foreground sm:text-xl">
            {meta.title}
          </p>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {meta.bio}
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild size="lg">
            <Link href="/contact">
              Get in Touch
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/projects">View My Work</Link>
          </Button>
          <Button variant="secondary" size="lg" asChild>
            <a href="/resume.pdf" download>
              <Download className="mr-2 h-4 w-4" />
              Resume
            </a>
          </Button>
        </div>

        {/* Social Links */}
        <div className="flex items-center space-x-4 pt-4">
          {meta.socials.github && (
            <Button variant="ghost" size="icon" asChild>
              <a
                href={meta.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub className="h-5 w-5" />
              </a>
            </Button>
          )}
          {meta.socials.linkedin && (
            <Button variant="ghost" size="icon" asChild>
              <a
                href={meta.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="h-5 w-5" />
              </a>
            </Button>
          )}
          {meta.socials.twitter && (
            <Button variant="ghost" size="icon" asChild>
              <a
                href={meta.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
              >
                <FaXTwitter className="h-5 w-5" />
              </a>
            </Button>
          )}
        </div>

        {/* Skills Preview */}
        <div className="pt-8 w-full max-w-2xl">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
            &gt; SKILLS EQUIPPED
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {meta.skills.slice(0, 6).map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 text-xs uppercase tracking-wider bg-secondary text-secondary-foreground border-2 border-secondary shadow-[2px_2px_0_0_var(--foreground)]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Mini Game */}
        <div className="pt-12 w-full">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-6 text-center">
            &gt; BONUS STAGE
          </p>
          <DinoGame />
        </div>
      </div>
    </div>
  );
}
