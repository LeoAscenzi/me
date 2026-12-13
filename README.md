# leoascenzi.com

My personal site: an about page, an interactive resume, project write-ups and a photo gallery.
Live at https://www.leoascenzi.com

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), generated as a fully
static site and deployed on [Vercel](https://vercel.com) (with Web Analytics and Speed Insights).

## Pages

| Route | What it is |
| --- | --- |
| `/` | About me |
| `/projects` | Work and personal project cards, each linking to a detail page in `/projects/<name>` |
| `/resume` | Education and experience, rendered from markdown files, plus a link to the PDF |
| `/photos` | Featured photos linking back to their Instagram posts |
| `/blogs` | Work in progress |

## Project structure

```
src/
  assets/          Images processed by Astro (resized and converted to WebP at build time)
    logos/           Company/school icons used on the resume
    project-resources/  Project cover images
    featured-photos/    Photos page images
  components/      Reusable UI: Navbar, Footer, Icon (inline SVG), Tag, project and resume cards
  data/            Content as data: projects, photos, tech tags, icon paths
  layouts/         ConnectedPage, the shared page shell (head, header, footer)
  pages/           File-based routes
    resume/          One markdown file per job (01_ is the newest)
    education/       One markdown file per school
public/            Files served as-is: favicons, social preview image, resume.pdf
```

## Updating content

- **New job:** add `src/pages/resume/NN_company.md` with `company`, `job_title`, `dates`, `location`,
  `image` (a filename in `src/assets/logos/`) and `imageLink` frontmatter, then the bullets as markdown.
  Number it so it sorts newest first.
- **New project:** add its cover image to `src/assets/project-resources/`, an entry in
  `src/data/projects_pagedata.js`, and a page in `src/pages/projects/`.
- **New photo:** add the image to `src/assets/featured-photos/` and an entry in `src/data/photos_pagedata.js`.
- **Resume PDF:** replace `public/resume.pdf`.

## Development

```sh
yarn install
yarn dev        # http://localhost:4321
yarn build      # static build (output goes to .vercel/output)
yarn preview
```

Icons are from [Font Awesome Free](https://fontawesome.com) (CC BY 4.0), inlined as SVG so no icon font is loaded.
