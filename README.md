# Jovan Yeo Kaisheng — Digital Portfolio

My personal portfolio site: the games, hackathon projects and internship work I've done as a Game Development & Technology student at Nanyang Polytechnic.

**Live site:** https://digitalportfolio-jade.vercel.app

## What's on the site

- **Home**: a short intro, featured projects and links to get in touch or download my resume.
- **Work**: every project, with filters for games, game jams, hackathons and internships. Each project has its own case study page.
- **About**: my background, work experience, studies, awards and technical skills.
- **Blog**: write-ups, such as what I learnt from my internship.
- **Resume**: a PDF anyone can download from the Home and About pages (`public/resume/`).

Projects include *Temasek: A Merchant's Journey* (a VR history game for the National Heritage Board), *Ah Ma, Remember or Not?* (2nd place at the H2 Games x NYP Game Jam), *One Choice* (Anti-Drug Jam 2026), my Dear.AI internship, and the HacX!, SDG Open Hack and Level Up! Now hackathons.

## Built with

- [Next.js](https://nextjs.org) (App Router) and TypeScript
- MDX for project and blog pages
- [Once UI](https://once-ui.com) components
- Hosted on [Vercel](https://vercel.com)

## Run it locally

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To check a production build:

```bash
npm run build
npm start
```

## Where to edit things

| What | Where |
| --- | --- |
| Name, role, socials, home page text | `src/resources/content.tsx` |
| About page (intro, work, studies, awards, skills) | `about` in `src/resources/content.tsx` |
| Projects | `src/app/work/projects/*.mdx`, one file per project |
| Blog posts | `src/app/blog/posts/*.mdx`, one file per post |
| Project images | `public/images/projects/<project-name>/` |
| Resume PDF | `public/resume/Jovan-Yeo-Kaisheng-Resume.pdf` |
| Profile photo | `public/images/avatar.jpg` |
| Colors, background, fonts, which pages are shown, site address | `src/resources/once-ui.config.ts` |
| Custom cursor | `src/components/CustomCursor.tsx` and `public/cursor/` |

## Add a project

```bash
npm run new:project "My Project Name"
```

This creates `src/app/work/projects/my-project-name.mdx` from `templates/project.mdx`, with the title and today's date filled in. Put the project's images in `public/images/projects/my-project-name/` and list them under `images:`. The first image is the cover. Cards show images in a 16:9 frame, so 16:9 images look best; other shapes are shown whole, without cropping.

## Add a blog post

```bash
npm run new:post "My Post Title"
```

This creates `src/app/blog/posts/my-post-title.mdx` from `templates/blog-post.mdx`. Write in normal Markdown below the `---` block.

## Drafts

New projects and posts start with `draft: true`. Drafts show up with `npm run dev` so you can preview them, but are hidden on the live site. Change it to `draft: false` to publish.

Files whose name starts with `_` (e.g. `_ideas.mdx`) are always ignored, so you can keep notes next to your posts.

## Hide a page

Set a route to `false` in `routes` inside `src/resources/once-ui.config.ts`, e.g. `"/gallery": false`.

## Deploying

Pushing to `main` deploys the live site on Vercel.

## Credits and license

The site started from the [Magic Portfolio](https://github.com/once-ui-system/magic-portfolio) template by Once UI and has been changed substantially since. The template is licensed under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/); see `LICENSE`. Project write-ups, images and videos belong to me and the teams I worked with.
