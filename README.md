# Johan Lund – Portfölj (Next.js + Node + Tailwind + Vercel)

En ren och enkel portfölj på svenska, byggd med **React (Next.js)** och **Tailwind CSS**.
Backend erbjuds via en enkel serverless-API-route: `app/api/projects/route.js`.

## Funktioner
- Två menyer/sidor: **Om mig** och **Projekt**
- Minimalistisk, mörk design med fokus på läsbarhet
- Delad datakälla för projekt (`data/projects.js`) som används både i frontend och API
- Zero-config deploy på **Vercel**

## Kom igång lokalt
```bash
npm install
npm run dev
# öppna http://localhost:3000
```

> Notera: ESlint-dependenser har medvetet utelämnats för att undvika versionskonflikter.
> Du kan lägga till dem senare vid behov.

## Deploy till Vercel
1. Skapa ett nytt Git-repo och pusha projektet till GitHub/GitLab/Bitbucket.
2. I **Vercel**, välj "Add New Project" och importera repot.
3. Framework: **Next.js** (auto-detekteras). Byggkommando: `next build` (standard). Output: `.next` (standard).
4. Deploy!

## Anpassning
- Uppdatera projekten i `data/projects.js`
- Justera text på sidorna i `app/om-mig/page.js` och `app/page.js`
- Byt färger/typografi i `app/globals.css` och `tailwind.config.js`

Lycka till! 🚀
