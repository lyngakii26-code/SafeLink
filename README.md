# SafeLink Technologies: FixMyHood

Business website for SafeLink Technologies, featuring the FixMyHood case study: a neighbourhood awareness and reporting platform for Juja residents around JKUAT Main Campus (community safety concerns and local service disruptions). Live at https://safelink-technologies.vercel.app

## Folders

| Path | Contents |
|---|---|
| `website/` | React + TypeScript + Tailwind CSS + React Router site |
| `website/src/content/fixmyhood.json` | All case-study content, aligned with the Word analysis and the presentation |
| `website/src/data/team.ts` | Team members, roles and bios (photos in `website/public/team/`) |
| `website/src/prototype/` | Interactive FixMyHood prototype: 9 resident screens and a moderator console |
| `website/public/docs/` | Files linked from the site: presentation PDF and Word analysis |
| `resources/` | Source materials: team photos, HCI brief, proposals, presentation |
| `docs/` | Retired generators from the first (infrastructure-routing) version. They no longer match the content file; do not use them. |

## Run the website

```powershell
cd website
npm.cmd install
npm.cmd run dev          # http://localhost:5173
npm.cmd run build        # production build in website/dist
npm.cmd run check:flows  # 37 scripted checks of the prototype flows
```

## Deploy

```powershell
cd website
npx.cmd vercel deploy --prod --yes
```

The project is `safelink-technologies` in the `lyn-munenes-projects` Vercel team. It is not connected to GitHub, so pushes do not deploy.

## Replacing the presentation PDF with PowerPoint

Copy the `.pptx` to `website/public/docs/FixMyHood_Presentation.pptx`, change `docs.presentation` in `website/src/data/company.ts` and the Part 6 row in `deliverables`, then rebuild and deploy.

## Photo credits

Project photos are from Unsplash under the free Unsplash License (commercial use allowed, no permission needed). They are stored in `website/public/projects/` and credited on each project page.

| Project | Photographer | Source |
|---|---|---|
| FixMyHood | Nicholas Gray | https://unsplash.com/photos/cJezwjFlJqc |
| CampusPay | Kojo Kwarteng | https://unsplash.com/photos/y-jrjUKYOsc |
| MediBook | Ninthgrid | https://unsplash.com/photos/BsboLMESZg8 |
| ShopSoko | Photos By Beks | https://unsplash.com/photos/PLMiACbs7Y4 |

## Open items

- Team bios and "Role on FixMyHood" text were written from each person's role. Each member should check theirs.
- Evaluation results: run the evaluation plan and add the findings. Until then the site describes research and evaluation as planned.
- The contact form validates and confirms but does not send email.
