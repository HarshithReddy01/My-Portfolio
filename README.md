# Alexis Anderson: Landscape Architecture Portfolio

A multi-page portfolio for Alexis Anderson, a landscape architecture student in the School of Design at South Dakota State University. Built with React 19, TypeScript 7 and Vite 8.

Live site: https://harshithreddy01.github.io/My-Portfolio/

## Run it

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the local development server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build |

The build in `dist/` is fully static and uses relative asset paths, so it can be hosted anywhere (Netlify, Vercel, GitHub Pages, S3, or a sub-folder of an existing site).

## Deployment

Every push to `master` builds the site and publishes it to GitHub Pages through `.github/workflows/deploy.yml`.

## Pages

Each page has its own address, so it works on any static host without server rules:

| Page | Address |
| --- | --- |
| Home | `#/` |
| About me | `#/about` |
| Work | `#/work` |
| Gallery | `#/gallery` |
| Recognition | `#/recognition` |
| Journey | `#/journey` |
| Contact | `#/contact` |

## Editing content

All content lives in `src/data/PortfolioRepository.ts`. Components only render what the repository provides.

| To change | Edit |
| --- | --- |
| Name, bio, tagline, hometown, program | `createProfile()` |
| Email, LinkedIn, Instagram, résumé | `contact` inside `createProfile()`; the links appear on the Contact page once filled in |
| Portrait photo | `portrait` inside `createProfile()` (files in `public/images/alexis/`) |
| Headline numbers | `createStats()` |
| Thunder Hill case study, map markers, team | `createProject()` |
| Dean's List, art competition, FFA and honor roll | `createDeansList()` and `createHonors()` |
| Timeline and toolkit | `createMilestones()` and `createToolkit()` |
| Navigation and page titles | `navigation` in the constructor |
| Image captions and alt text | `src/data/imageCatalog.ts` |

## Structure

```
src/
  models/      domain classes (Profile, Project, Scheme, Honor, Milestone, ImageAsset) and routes
  data/        PortfolioRepository, ImageLibrary and the image catalog
  services/    HashRouter, ContourField (generated topographic lines), ScrollController, ScrollLock, AssetPath
  hooks/       route, in-view reveals, scroll progress, count-up, reduced motion
  context/     LightboxProvider
  components/  home, hero, about, work, gallery, recognition, journey, contact, layout and ui
  styles/      design tokens and global styles
public/images/alexis/         personal photographs and artwork (web-optimised)
public/images/thunder-hill/   Thunder Hill drawings, plans and photographs (full size and thumbnail)
```

## Image credit

Thunder Hill drawings, plans and photographs come from the Thunder Hill Speedway proposal by the SDSU School of Design team, produced with the Prairie Band Potawatomi Nation and the Tribal Technical Assistance to Brownfields program at Kansas State University. The work is credited as a team project throughout the site.

## Sources

- SDSU School of Design, Thunder Hill Speedway Project: https://www.sdstate.edu/school-design/thunder-hill-speedway-project
- SDSU Dean's Lists, Fall 2024, Spring 2025, Fall 2025 and Spring 2026: https://www.sdstate.edu/academics/deans-list
- Belle Fourche Beacon: FFA State LDEs (December 2023), Rushmore Leadership Retreat (October 2023) and Belle Fourche High School honor rolls (2022 to 2024): https://www.bellefourchebeacon.com
- SDSU Landscape Architecture (BLA) program page: https://www.sdstate.edu/programs/undergraduate/landscape-architecture-bla
- SDSU Landscape Architecture program announcements: Juried Student Art & Design Competition, ASLA 2026, Sustainability Club and Parks for Pollinators BioBlitz
