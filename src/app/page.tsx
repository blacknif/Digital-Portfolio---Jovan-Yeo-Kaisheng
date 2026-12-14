import {
  Heading,
  Text,
  Button,
  RevealFx,
  Column,
  Badge,
  Row,
  Schema,
  Meta,
  Line,
} from "@once-ui-system/core";
import { home, about, person, baseURL, routes, work, resume } from "@/resources";
import { getPosts } from "@/utils/utils";
import { Newsletter } from "@/components";
import { Projects } from "@/components/work/Projects";
import { Posts } from "@/components/blog/Posts";

export async function generateMetadata() {
  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL: baseURL,
    path: home.path,
    image: home.image,
  });
}

export default function Home() {
  const totalProjects = getPosts(["src", "app", "work", "projects"]).length;
  const shownProjects = home.featuredProjects?.length ?? 3;
  return (
    <Column maxWidth="m" gap="xl" paddingY="12" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image={`/api/og/generate?title=${encodeURIComponent(home.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column fillWidth horizontal="center" gap="m">
        <Column maxWidth="s" horizontal="center" align="center">
          {home.featured.display && (
            <RevealFx
              fillWidth
              horizontal="center"
              paddingTop="16"
              paddingBottom="32"
              paddingLeft="12"
            >
              <Badge
                background="brand-alpha-weak"
                paddingX="12"
                paddingY="4"
                onBackground="neutral-strong"
                textVariant="label-default-s"
                arrow={false}
                href={home.featured.href}
              >
                <Row paddingY="2">{home.featured.title}</Row>
              </Badge>
            </RevealFx>
          )}
          <RevealFx translateY="4" fillWidth horizontal="center" paddingBottom="16">
            <Heading wrap="balance" variant="display-strong-l">
              {home.headline}
            </Heading>
          </RevealFx>
          <RevealFx translateY="8" delay={200} fillWidth horizontal="center" paddingBottom="32">
            <Text wrap="balance" onBackground="neutral-weak" variant="heading-default-xl">
              {home.subline}
            </Text>
          </RevealFx>
          <RevealFx paddingTop="12" delay={400} horizontal="center">
            <Row gap="12" wrap horizontal="center">
              <Button
                id="work"
                data-border="rounded"
                href={work.path}
                variant="primary"
                size="m"
                weight="default"
                arrowIcon
              >
                View my work
              </Button>
              <Button
                id="contact"
                data-border="rounded"
                href={`mailto:${person.email}`}
                variant="secondary"
                size="m"
                weight="default"
                prefixIcon="email"
              >
                Get in touch
              </Button>
              <Button
                id="resume"
                data-border="rounded"
                href={resume}
                variant="secondary"
                size="m"
                weight="default"
                prefixIcon="document"
              >
                Resume
              </Button>
            </Row>
          </RevealFx>
        </Column>
      </Column>
      <RevealFx translateY="16" delay={600}>
        <Projects
          slugs={home.featuredProjects}
          range={home.featuredProjects ? undefined : [1, 3]}
        />
      </RevealFx>
      {totalProjects > shownProjects && (
        <Row fillWidth horizontal="center" style={{ marginTop: "-2.5rem" }}>
          <Button href={work.path} variant="secondary" size="m" data-border="rounded" arrowIcon>
            See all {totalProjects} projects
          </Button>
        </Row>
      )}
      {routes["/blog"] && (
        <Column fillWidth gap="24" marginBottom="l" marginTop="40">
          <Row fillWidth paddingRight="64">
            <Line maxWidth={48} />
          </Row>
          <Row
            fillWidth
            gap="24"
            marginTop="40"
            s={{ direction: "column", marginTop: "16", gap: "8" }}
          >
            <Row
              flex={1}
              paddingLeft="l"
              paddingTop="24"
              s={{ paddingLeft: "16", paddingTop: "8" }}
            >
              <Heading as="h2" variant="display-strong-xs" wrap="balance">
                Latest from the blog
              </Heading>
            </Row>
            <Row flex={3} paddingX="20" s={{ paddingX: "0" }}>
              <Posts range={[1, 2]} columns="2" />
            </Row>
          </Row>
          <Row fillWidth paddingLeft="64" horizontal="end">
            <Line maxWidth={48} />
          </Row>
        </Column>
      )}
      <Newsletter />
    </Column>
  );
}
