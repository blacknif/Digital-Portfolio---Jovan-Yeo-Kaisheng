# Digital Portfolio

Welcome to the source code for my personal portfolio! This site showcases my projects, skills, and background.

Built with Next.js and the [Magic Portfolio](https://github.com/once-ui-system/magic-portfolio) template by Once UI.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where to edit things

| What | Where |
| --- | --- |
| Name, role, socials, home page text | `src/resources/content.tsx` (search for `EDIT ME`) |
| About me (intro, work, studies, skills) | `src/resources/content.tsx` → `about` |
| Projects | `src/app/work/projects/*.mdx` — one file per project |
| Blog posts | `src/app/blog/posts/*.mdx` — one file per post |
| Gallery photos | `public/images/gallery/` + `gallery` in `content.tsx` |
| Profile photo | replace `public/images/avatar.jpg` |
| Colors, fonts, which pages are shown, domain | `src/resources/once-ui.config.ts` |

## Add a project

```bash
npm run new:project "My Project Name"
```

This copies `templates/project.mdx` into `src/app/work/projects/my-project-name.mdx`, with the title and today's date filled in. Open it and fill in the sections. Put the project's images in `public/images/projects/my-project-name/` and list them under `images:` (the first one is the cover).

## Add a blog post

```bash
npm run new:post "My Post Title"
```

This creates `src/app/blog/posts/my-post-title.mdx` from `templates/blog-post.mdx`. Write in normal Markdown below the `---` block.

## Drafts

New projects and posts start with `draft: true`. Drafts show up when you run `npm run dev` so you can preview them, but are hidden on the live site. Change it to `draft: false` to publish.

Files whose name starts with `_` (e.g. `_ideas.mdx`) are always ignored, so you can keep notes next to your posts.

## Update the About page

Everything is in the `about` object in `src/resources/content.tsx`. Each section (`intro`, `work`, `studies`, `technical`) has a `display` switch to show or hide it. To add another job, school or skill, copy one `{ ... }` block in that list and paste it below.

## Hide a page

Set a route to `false` in `routes` inside `src/resources/once-ui.config.ts`, e.g. `"/gallery": false`.
