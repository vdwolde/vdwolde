# Findable: public web pages in search results and AI answers

Read this when the text is a page of a public website, its title or its meta description. Any language. It adds to the
mode's playbook and replaces nothing in it. The aim is a page that answers a real reader; Google says its AI features
run on normal Search, so there is no second set of rules for AI (G-AI). Where a source below clashes with Google, Google leads.

**Labels:** `proven` = an official page of Google or Bing says it · `plausible` = sound practice that no official page
states. A label is not a promise of ranking or citation. Codes: see "Sources and licences".

## The page

- One page, one question or task. No second page for the same question: improve the one that exists. `plausible` (OPEN, SEO)
- The first lines give the answer or the offer, then the proof. `plausible` (GEO, OPEN)
- Use the words the reader uses; a beginner and an expert search differently. `proven` (G-START)
- Name the subject where "it" or "this" would leave a reader who starts halfway lost. `plausible` (GEO)
- Organise in paragraphs and sections with headings that give a clear structure. `proven` (G-AI)
- A heading says what follows. A question as heading only when readers ask it. `plausible` (GEO, SEO)
- Use a table to compare and a visible question-and-answer block for real questions, when they help the reader;
  markup for them is a build matter. `proven` (BING) A list for steps. `plausible` (SEO)

## What only this company knows

- Give first-hand content: own cases, numbers, photos, process, choices and their reasons. A summary of what others
  say adds little. `proven` (G-AI, G-HELP)
- Never invent, and never fill a gap with general talk. Write `[open: what is missing, who knows it]` in the text and
  list every marker for the user. `proven`: false or unchecked content breaks trust (G-HELP, G-GEN)
- Back a claim with a source, an example or a number the reader can check; link the source. `proven` (BING, G-HELP, G-LINK)
- Make clear who wrote it or who the company is, where a reader expects that: byline, author page, About page.
  Real people and real credentials only. `proven` (G-HELP)
- One company, one set of facts: the same names, numbers and claims on every page, profile, image and video. Report
  a contradiction, do not pick a side. `proven` (BING; site name: G-ORG)

## Title, description, headings, links, images

- Each page has its own title: descriptive, concise, true, in the page's language. No boilerplate, no repeated terms.
  The site name once, at the start or the end. `proven` (G-TITLE)
- One main heading that stands out as the page's title (the first visible `h1`), without exaggeration. `proven`
  (G-TITLE, G-HELP)
- Each page has its own description that sums up this page with its specific facts, not a list of keywords. Google
  often takes the snippet from the page text instead. `proven` (G-SNIP)
- Link text says what is on the other side; never "click here" or "read more" alone. Link in context, not in a chain.
  `proven` (G-LINK)
- Every page that matters gets a link from at least one other page, and links on to what helps the reader. No ideal
  number. `proven` (G-LINK)
- Alt text says what the image shows, in the context of the page; no keyword list. `proven` (G-IMG)
- Put an image near the text it belongs to; give the file a short descriptive name. `proven` (G-IMG)
- A URL has readable words, not an id. `proven` (G-START)

## Keeping it true

- Update a page when its facts change. `proven` (G-AI, BING)
- Never move a date without a real change. `proven` (G-HELP)
- Show a date on an article or a case, where its age matters to the reader. `plausible` (SEO)

## AI-written text

- Allowed when it gives real value. A person checks every fact before publication, also in title, description, alt
  text and structured data. `proven` (G-GEN)
- Say how it was made where a reader would reasonably ask. `proven` (G-HELP)

## Local focus or whole country

The owner's choice for the company sites: they aim at the whole of the Netherlands. No region or town in titles,
headings or copy to attract searches. The address is company data only (footer, contact page, structured data).
A list of towns or regions to rank for is keyword stuffing. `proven` (G-SPAM) A real fact, such as where a case took
place, may stay.

## Do not

| Do not | Why | Label, source |
|---|---|---|
| Make pages per town or per wording variant | Doorway and scaled content abuse | `proven` G-SPAM, G-AI |
| Publish many generated pages that add nothing | Scaled content abuse, however they are made | `proven` G-SPAM, G-GEN |
| Repeat keywords until the text reads oddly | Keyword stuffing | `proven` G-SPAM |
| Hide text or links for search engines | Hidden text abuse; a normal accordion or tab is fine | `proven` G-SPAM |
| Buy links or place fake mentions | Link spam; inauthentic mentions do not help | `proven` G-SPAM, G-AI |
| Invent an author, a credential or a freshness date | Deception marks a page as low quality | `proven` G-HELP |
| Write to a word count | Google has no preferred count | `proven` G-HELP |
| Cut text into "AI chunks", rewrite it for AI, or add `llms.txt` or AI markup for Google | Google Search does not use or need it | `proven` G-AI |

## Page plan (fill in before writing)

| Field | Answer |
|---|---|
| Who reads it | |
| Which one question or task | |
| Main term, in the reader's words | |
| What only this company can say | |
| Proof (case, number, photo, source) | |
| Next step for the reader | |
| Links in (from which pages) · links out (to which pages) | |
| Title · description · `h1` | |

An unknown answer becomes `[open: …]`. If "what only this company can say" stays empty, tell the user before you write.

## Check before done

Answer yes or no; report each "no".

1. Does the page answer one question or task, and does no other page answer the same one?
2. Do the first lines give the answer?
3. Is there something only this company can say, with proof?
4. Can every claim and number be traced to the user, the source text or a linked source?
5. Are all `[open: …]` markers listed for the user, and none left in a page that goes live?
6. Do names and facts match the other pages?
7. Are title, description and `h1` present, unique and true to the page?
8. Do the link texts and alt texts make sense on their own?
9. Does another page link to this one?
10. Did a person check the AI-written parts, or does the report say nobody did yet?

## Sources and licences

Official pages (they lead):

| Code | Page |
|---|---|
| G-AI | https://developers.google.com/search/docs/fundamentals/ai-optimization-guide |
| G-HELP | https://developers.google.com/search/docs/fundamentals/creating-helpful-content |
| G-GEN | https://developers.google.com/search/docs/fundamentals/using-gen-ai-content |
| G-START | https://developers.google.com/search/docs/fundamentals/seo-starter-guide |
| G-SPAM | https://developers.google.com/search/docs/essentials/spam-policies |
| G-TITLE | https://developers.google.com/search/docs/appearance/title-link |
| G-SNIP | https://developers.google.com/search/docs/appearance/snippet |
| G-LINK | https://developers.google.com/search/docs/crawling-indexing/links-crawlable |
| G-IMG | https://developers.google.com/search/docs/appearance/google-images |
| G-ORG | https://developers.google.com/search/docs/appearance/structured-data/organization |
| BING | https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/ |

Ideas rewritten from: SEO = claude-seo (c) 2026 agricidaniel, MIT · GEO = geo-seo-claude (c) 2026 Zubair Trabzada,
MIT · OPEN = open-seo (c) 2026 Ben Senescu, MIT.
