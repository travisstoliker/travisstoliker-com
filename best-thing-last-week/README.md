# What Is the Best Thing That Happened on Earth Last Week

A front page on Travis Stoliker's site, at `/best-thing-last-week/`.

Traditional news answers what is the worst thing that happened in the world today. This paper answers what is the best thing. Later it may also be a newsletter. This edition is only the website.

## What it is

Static HTML and CSS, in the same kind of folder as `/michigan-data-center-facts/`. The folder name is the URL. `index.html` is the page. There is no app, no build, and no Wix project.

The page is a broadsheet front page: a masthead, a dateline, a motto, one lead story, shorter items in columns, and horizontal rules. On a narrow screen the columns stack into one readable column.

It does not change the homepage or any other page. It does not change the GitHub Pages domain settings or stoliker.co.

## How to preview

From the repository root:

```bash
python3 -m http.server 8765
```

Open `http://127.0.0.1:8765/best-thing-last-week/`.

There is nothing to compile. Deploy happens the same way the rest of this repository already publishes its files. This page does not add a new hosting project.

## How to update stories

1. Edit `index.html`. Keep one lead and a handful of shorter items.
2. Set the dateline to the new edition date, and bump `Vol.` and `No.` when you publish another issue.
3. Every real story needs a link to a source you have opened. Quote only words that appear in that source. Do not invent facts, quotes, numbers, or sources.
4. If you cannot open a source, do not publish the item as news. Mark it on the page with `<p class="placeholder-flag">Placeholder</p>` and use copy that says it is a placeholder. The class is already in `css/styles.css`.
5. Update the source list in this file so each item is marked real or placeholder, with the URL you opened.

## Newsletter

The mail box at the bottom is not wired up. It is not connected to a paid service. It does not send email. It does not store addresses, not in a database and not in the browser. Submitting the form only shows a note that signups are not open yet.

The Cloudflare Web Analytics snippet at the bottom of `index.html` is the same visit counter used on the rest of this site. It does not receive signup addresses.

## This edition

Edition date: Wednesday, December 16, 2026. Coverage window: December 7 to December 15, 2026. No item on the page is a placeholder.

Real items and the sources that were opened:

| Item | What happened, as reported | Source opened |
| --- | --- | --- |
| Lead. A man lost since Thanksgiving is found alive west of Black Canyon City. | Rescue on the night of December 11, 2026, about 10 miles west of Black Canyon City, Arizona. | https://www.12news.com/article/life/heartwarming/man-lost-since-thanksgiving-in-remote-arizona-backcountry-rescued-by-good-samaritans/75-88fdb72d-7e0e-40c3-a753-e960c00a9f8e and https://www.fox10phoenix.com/news/missing-phoenix-man-rescued-after-surviving-remote-arizona-backcountry-since-thanksgiving |
| A ridge above Hanalei Bay is now in a land trust. | Gift of about 122 acres in Hanalei, Kauaʻi, announced in December 2026. | https://kauainownews.com/2026/12/10/hawaii-land-trust-receives-landmark-gift-of-122-acres-in-hanalei/ and https://www.hilt.org/hanalei-iki |
| After the fires, monitors hear 97 bird species. | IFAW release, December 15, 2026, Two Thumbs Wildlife Sanctuary. | https://www.ifaw.org/press-releases/bird-shazam-nature-bounce-back-black-summer |
| A long count finds more native fish, and a warning. | Queen Mary University of London, December 7, 2026, on Environment Agency surveys from 2000 to 2023. Salmon and eels declined. | https://www.qmul.ac.uk/news/latest-news/2026/science-and-engineering/se/fish-diversity-in-english-rivers-has-improved-survey-suggests.html |
| Researchers find about half of the mussels they set free. | University at Buffalo, December 10, 2026. The summer 2026 check found about 200 of about 400 mussels released in fall 2025. | https://www.buffalo.edu/ubnow/stories/2026/12/Niagara-River-mussels.html |

Placeholders: none.

## Decisions

- The slug is `/best-thing-last-week/`, matching the folder style of `/michigan-data-center-facts/`.
- The page is hand-written HTML and CSS so it can sit in this static site. No framework, no Wix, no new Cloudflare Worker.
- The homepage is left alone, so existing pages do not change. `sitemap.xml` gains one URL for this path, the same way the data center page is listed.
- The motto keeps both halves of the brief: traditional news answers what is the worst thing that happened in the world today, and this paper answers what is the best thing.
- The lead is this edition's front-page choice. It is not a claim that every event on Earth was ranked.
- Story dates are the dates on the sources that were opened. The fish study describes 2000 to 2023 and was reported on December 7. The mussel check happened in summer 2026 and was reported on December 10. The rescue itself was December 11.
- A separate build was started and cancelled before this one. The other remote branches and the closed pull requests are about the data center page and older site work. None of them contain this paper, and none were used as a base. This edition starts from `main`.
- Signups stay unwired until someone chooses a sender and a place to store addresses. Do not connect a paid email service in this folder without saying so here.
