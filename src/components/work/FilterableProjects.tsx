"use client";

import { useState } from "react";
import { Button, Column, Row } from "@once-ui-system/core";
import { ProjectCard } from "@/components/ProjectCard";

export interface FilterableProject {
  slug: string;
  title: string;
  summary: string;
  images: string[];
  link: string;
  hasContent: boolean;
  category: string;
  facts: string[];
  avatars: { src: string; "aria-label"?: string }[];
}

interface FilterableProjectsProps {
  projects: FilterableProject[];
  /** Categories in the order the filter buttons should appear */
  categoryOrder?: string[];
}

export function FilterableProjects({ projects, categoryOrder = [] }: FilterableProjectsProps) {
  const [active, setActive] = useState("All");

  const present = Array.from(new Set(projects.map((p) => p.category).filter(Boolean)));
  const categories = [
    ...categoryOrder.filter((c) => present.includes(c)),
    ...present.filter((c) => !categoryOrder.includes(c)),
  ];
  const shown = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <Column fillWidth gap="xl">
      {categories.length > 1 && (
        <Row fillWidth horizontal="center" gap="8" wrap paddingX="l" role="group" aria-label="Filter projects">
          {["All", ...categories].map((category) => {
            const count =
              category === "All"
                ? projects.length
                : projects.filter((p) => p.category === category).length;
            const selected = active === category;
            return (
              <Button
                key={category}
                size="s"
                data-border="rounded"
                variant={selected ? "primary" : "secondary"}
                aria-pressed={selected}
                onClick={() => setActive(category)}
              >
                {category} ({count})
              </Button>
            );
          })}
        </Row>
      )}
      <Column fillWidth gap="xl" marginBottom="40" paddingX="l">
        {shown.map((post, index) => (
          <ProjectCard
            priority={index < 2}
            key={post.slug}
            href={`/work/${post.slug}`}
            images={post.images}
            title={post.title}
            description={post.summary}
            hasContent={post.hasContent}
            avatars={post.avatars}
            link={post.link}
            facts={post.facts}
          />
        ))}
      </Column>
    </Column>
  );
}
