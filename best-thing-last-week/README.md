# What Is the Best Thing That Happened on Earth Last Week

A front page on Travis Stoliker's site, at `/best-thing-last-week/`.

Traditional news answers what is the worst thing that happened in the world today. This paper answers what is the best thing. Later it may also be a newsletter. This edition is only the website.

## What it is

Static HTML and CSS, in the same kind of folder as `/michigan-data-center-facts/`. The folder name is the URL. `index.html` is the page. There is no app, no build, and no Wix project.

The page is a broadsheet front page: a masthead, a dateline, a motto, one lead story, shorter items, and horizontal rules. On a narrow screen the items stack into one readable column.

Each story is a short headline and a dek of one or two sentences, then the source link. Readers should get the story from those lines. Do not hang paragraphs of detail under the headline.

The site index for language models is `llms.txt` at the repository root. It links this page, the homepage, the data center facts page, Times Table Road Trip, Direct Instruction Reading, and the sitemap for the press archive. When you add a public path, add a line there. Do not describe a page beyond what that page says.

It does not change the homepage or any other page. It does not change the GitHub Pages domain settings or stoliker.co.

## How to preview

From the repository root:

```bash
python3 -m http.server 8765
```

Open `http://127.0.0.1:8765/best-thing-last-week/`.

There is nothing to compile. Deploy happens the same way the rest of this repository already publishes its files. This page does not add a new hosting project.

## How to update stories

1. Edit `index.html`. Keep one lead and a handful of shorter items. Write a short headline and a dek that gives the story in one breath. Keep the source link.
2. Set the dateline to the new edition date, and bump `Vol.` and `No.` when you publish another issue.
3. Every real story needs a link to a source you have opened. Quote only words that appear in that source. Do not invent facts, quotes, numbers, or sources.
4. If you cannot open a source, do not publish the item as news. Mark it on the page with `<p class="placeholder-flag">Placeholder</p>` and use copy that says it is a placeholder. The class is already in `css/styles.css`.
5. Update the source list in this file so each item is marked real or placeholder, with the URL you opened.

## Newsletter

The mail box at the bottom is not wired up. It is not connected to a paid service. It does not send email. It does not store addresses, not in a database and not in the browser. Submitting the form only shows a note that signups are not open yet.

The Cloudflare Web Analytics snippet at the bottom of `index.html` is the same visit counter used on the rest of this site. It does not receive signup addresses.

## This edition

Edition date: Wednesday, December 16, 2026. Coverage window: December 8 to December 16, 2026. No item on the page is a placeholder.

The first set of stories was replaced after review. The shorter items are products and treatments that reached customers or patients: a ride people can book, a medicine patients can get, or a factory that has started shipping. The lead is Neuralink's December 8 report that a participant in the CONVOY trial used an investigational brain-controlled robotic arm at home. The page still leaves out conference results and work done by a government agency.

Real items and the sources that were opened:

| Item | What happened, as reported | Source opened |
| --- | --- | --- |
| Lead. For the first time in nine years, a paralyzed man fed himself at Thanksgiving with his thoughts, and his mom sat down beside him to eat her own meal. | On December 8, 2026 Neuralink said it received FDA approval to investigate independent at-home use of a robotic arm in the CONVOY study, with no engineers in the room. The N1 implant and the arm remain investigational. The implant reads the motor cortex and commands all seven joints at once, without switching modes. One participant said this Thanksgiving was the first in nine years he could feed himself, so his mother could sit and eat her own meal. | https://neuralink.com/updates/robotic-arm-embodiment/ and https://insidebci.com/news/2026-12-09-neuralink-robotic-arm-independent-home-use-fda-convoy/ |
| Driverless taxis spread to 8 U.S. cities, and Tesla logged 3.1 million miles with no injuries it caused. | Cybercab public rides in Miami on December 10, 2026. Tesla lists 8 cities. Its safety report counts 3,112,541 miles with no safety monitor from January 22 to October 18, 2026, and 0 people injured by a robotaxi. An NHTSA estimate puts 2025 U.S. traffic deaths at 36,640. | https://www.cbsnews.com/miami/news/tesla-cybercab-launch-miami-third-city-robotaxi-riders-county-officials-waymo/ and https://www.miaminewtimes.com/news/tesla-launches-cybercabs-in-miami-with-5-rides-40603573/ and https://www.tesla.com/robotaxi/safety and https://www.smartcitiesdive.com/news/us-traffic-deaths-decline-2025-nhtsa/816438/ |
| A once-a-day pill already used for obesity is now approved for type 2 diabetes. | Foundayo was approved in April 2026 for weight loss and on December 11, 2026 for type 2 diabetes. Lilly said it is on sale. The label warns of thyroid C-cell tumors. | https://www.fda.gov/drugs/news-events-human-drugs/fda-approves-new-oral-glp-1-treatment-type-2-diabetes-mellitus and https://investor.lilly.com/news-releases/news-release-details/fda-approves-lillys-foundayo-orforglipron-once-daily-glp-1-pill and https://www.lilly.com/hcp/medical-information/answers/is-foundayo-orforglipron-approved-and-is-it-available-309937 |
| Apple starts assembling Mac minis in Houston, a first for that Mac. | Shipping of Houston-assembled Mac minis began December 15, 2026. Parts come from around the world. Mac Pro has been assembled in Austin since 2013. | https://www.apple.com/newsroom/2026/12/apple-begins-mac-mini-final-assembly-in-houston/ and https://www.cnbc.com/2026/12/15/apple-starts-shipping-first-us-made-mac-minis-from-houston.html and https://www.apple.com/newsroom/2019/09/apples-new-mac-pro-to-be-made-in-texas/ |
| A myeloma drug that kept cancer from worsening far longer can now be used earlier. | Tecvayli approval on December 10, 2026, after as few as 1 prior treatment instead of at least 4. At 18 months, an estimated 69.8% versus 26.9% had not worsened. Boxed warning remains. | https://www.fda.gov/drugs/cancer-approvals/fda-approves-teclistamab-relapsed-or-refractory-multiple-myeloma and https://www.onclive.com/view/fda-approves-teclistamab-for-early-r-r-myeloma |
| One blood draw can now screen adults 50 and older for dozens of cancers, including many with no routine screening test. | FDA approved Galleri on December 15, 2026. In one study it identified 35% of cancers over 12 months. | https://www.fda.gov/news-events/press-announcements/first-fda-approval-multi-cancer-detection-blood-test-adults-aged-50-and-older |
| Kidney stones can now be broken up without cuts or anesthesia, while the patient stays awake. | SonoMotion said the first commercial U.S. patients were treated with Break Wave at UCI Health on December 16, 2026. | https://www.prnewswire.com/news-releases/first-commercial-patients-treated-with-sonomotions-anesthesia-free-kidney-stone-technology-at-uci-health-302968538.html |
| For the first time, people with severe Sjogren's disease have a treatment aimed at the disease itself. | FDA approved Novartis's Khondaya on December 15, 2026 as the first targeted treatment for adults with severe Sjogren's disease. | https://www.fda.gov/news-events/press-announcements/fda-approves-first-treatment-severe-sjogrens-disease-chronic-autoimmune-condition and https://www.novartis.com/news/media-releases/novartis-receives-fda-approval-khondaya-ianalumab-first-targeted-treatment-sjogrens-disease |

Placeholders: none.

### Considered and left off

- The first edition's five stories. The rescue was a sheriff operation. The land gift, bird recordings, fish survey, and mussel check were not products or treatments in customers' hands. The fish study was supported by a government department.
- Starship Flight 16. SpaceX set a target of December 20, 2026. The flight had not launched.
- Falcon 9 national-security flights in the same week. The payloads were for a government agency.
- Tesla's holiday software update and FSD v15. Reports described an early rollout, and the performance figures were the company's claims.
- Apple Home Collection devices. Removed from this edition. The page does not add a nonprofit, charity, donation, or philanthropy story.
- Velexbru for a rare brain cancer. Accelerated approval on December 3, 2026, before this window, from a single-arm study of 47 patients.
- A Neuralink pivotal trial clearance for control of digital devices. That starts a study. It is not this edition's robotic-arm story. The arm update is on the page because a participant already used the investigational arm at home, and the copy says the devices are still in trials.
- POPWTR sparkling water. The company said the website opened December 16 and retail was planned for January 2027.
- The Ren health app. A new app, not a proven medical result.
- Private Cybercab deliveries to buyers. Some invited customers saw paperwork. A completed handover was not confirmed.
- Amazon's Echo Show 16. Amazon said shipping started December 16, 2026. It was left off because this edition already had the Houston shipment and the Home Collection on sale. The page is at https://www.aboutamazon.com/news/devices/echo-show-16-setup-features.

## Decisions

- The slug is `/best-thing-last-week/`, matching the folder style of `/michigan-data-center-facts/`.
- The page is hand-written HTML and CSS so it can sit in this static site. No framework, no Wix, no new Cloudflare Worker.
- The homepage is left alone, so existing pages do not change. `sitemap.xml` gains one URL for this path, the same way the data center page is listed.
- The motto keeps both halves of the brief: traditional news answers what is the worst thing that happened in the world today, and this paper answers what is the best thing.
- The lead is this edition's front-page choice. It is not a claim that every event on Earth was ranked.
- Story dates are the dates on the sources that were opened. The December 16, 2026 revision replaced the first five stories. Shorter items have to be things that reached customers or patients: a ride people can book, a product on sale, a medicine already available, or a factory that has started shipping. The lead can be a clinical update when a person has already used the device and the copy keeps the investigational limit. Early trials with no reported use, lab results, conference presentations, and government programs stay off the page. The copy reports what the sources say and does not add a pitch.
- A separate build was started and cancelled before this one. The other remote branches and the closed pull requests are about the data center page and older site work. None of them contain this paper, and none were used as a base. This edition starts from `main`.
- Signups stay unwired until someone chooses a sender and a place to store addresses. Do not connect a paid email service in this folder without saying so here.
