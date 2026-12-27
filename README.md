# thedanielabe.com

    npm install       first time only
    npm run dev       preview at http://localhost:3000 (or the port it prints) while editing
    npm run build     writes the finished website to the `out` folder

Upload everything inside `out` to any web host, cPanel included.

## Add an article
Create a file in `content/articles`, for example `my-new-article.md`. The file name becomes the web address.

    ---
    title: "My new article"
    summary: "One sentence that makes people want to read it."
    date: 2027-01-15
    topic: Leadership
    image: /media/pitch-stage.webp
    alt: What the picture shows
    ---

    Write here. Use ## for headings and > for highlighted quotes.

Put new pictures in `public/media`. The three newest articles appear on the home page.

## Change lists and figures
Journey, talks, figures, countries, organisations and contact details are all in `lib/site.ts`.
