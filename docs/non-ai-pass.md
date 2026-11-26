# Non-AI pass (2026-11-26)

The user liked the look and asked for the page to read less AI-made.

A first try changed the layout too: it added an About us section, showed one large job, led the testimonials with one quote and listed jobs under each city. The user preferred the old layout ("restore that ... make it non AI. but same layout").

The old layout and styles are back exactly as they were. **Only the words changed.**
The second layout is kept in `D:/CodexOutputs/Landing_NonAI_Layout_20261126/second-layout/`.
Full-page screenshots of all three versions are in `docs/compare/` (kept on this computer only, not in git).

## Words changed

| Where | Before | Now |
|---|---|---|
| Intro | "…One team plans the room, brings the equipment and stays for the first show." | Says who New Wings works with and where |
| Hero button | Ask about your room | Send an enquiry |
| Services heading | Everything between the projector and the back row (a slogan) | What we supply and fit |
| Service lines | "A real cinema room in your house, not a TV with big speakers", "A whisper on screen should reach the back row" | Plain statements, one fact per sentence. No "X, not Y" and no copywriter lines |
| Jobs heading | A few rooms we've worked on | Recent jobs |
| Job notes | "Asked for at the last minute, delivered in two days." (fragments) | Full sentences |
| Testimonials heading | In their own words | What our clients said |
| Testimonials | Smoothed into company English | The clients' own wording, with only obvious spelling and capitals fixed |
| Areas line | "Somewhere else in South India? Ask anyway. We travel for the right job." | "For a job somewhere else in South India, call us and ask." |
| Questions heading | What people ask us first | Questions people ask us |
| FAQ answers | General | Name the real jobs where it helps (Jothi Cinema, Sree Padman Theatre) |
| Enquiry heading | Tell us about your room | Send us an enquiry |
| Small labels | What we do / What clients say | Services / Clients |
| Footer link | Walk through our 3D theatre | Visit our 3D theatre |

## Second round (same day, same layout)

The user asked for these changes:
- **Places:** Chennai, Bangalore, Andhra and Kerala. Never say "South India". Say all over India instead.
  - The heading is now "...across India".
  - The strip says "clients across India".
  - The areas line is "Most of our jobs are in Chennai, Bangalore, Andhra and Kerala. We also take jobs all over India."
- **The cities line:** the big two-line list with red slashes looked AI-made. It is now one line at a smaller size, from 768 px wide up, with plain ink commas between the places. Phones wrap it to two lines.
- **Motion:** each scroll fade now finishes within the first 120 px. The 5+ / 50+ / Galalite strip no longer fades in, because on phones it sat half-faded at the bottom of the first screen. That dropped Lighthouse accessibility to 97, and it is back to 100 now.

## Third round: fonts and type (same day, same layout)

The user felt some fonts looked AI-chosen.
- **Started with:** Big Shoulders for headings and Jost (a geometric sans) for reading. That pairing is typical of generated landing pages.
- **Tried:** three pairs, built as previews in the same layout. Screenshots are in `docs/compare/font-options/`.
  - A: League Gothic + Newsreader
  - B: Archivo Extra Condensed + Source Serif 4. Its 90 KB heading font cost one Lighthouse point.
  - C: Libre Franklin + Libre Caslon Text
- **The user chose C** ("Use C"). Both fonts are OFL and self-hosted, about 80 KB in all.
  - **Libre Franklin** (headings, weight 800): the open revival of Franklin Gothic (1902), the classic newspaper headline face. It is a normal-width face, so the big lines are a little smaller than before. The layout is the same.
  - **Libre Caslon Text** (reading, 400 and 700 only): a revival of Caslon, the letterpress text face. `font-synthesis: none` stops fake weights and italics.
  - The page looks like an old cinema advert in a newspaper.
- **Labels are set like print:** sentence case at normal spacing, no tiny tracked capitals. This covers the top line, section labels, job lines, contact labels, photo captions, buttons and the phone bar. Headings stay in capitals.
- **Apostrophes:** the content uses print apostrophes (’).
- **Checked:** the project build matches the approved preview screenshot byte for byte.
  - Lighthouse is 100 / 100 / 100 on phone and desktop. LCP is 1.6 s on phone and 0.4 s on desktop.
  - Screenshots: `docs/compare/fonts-final-desktop.png` and `fonts-final-phone.png`.
- **Backups:** `D:/CodexOutputs/Landing_NonAI_Layout_20261126/before-fonts/` (Big Shoulders + Jost) and `league-gothic-pair/` (pair A).

## Writing rules for later content

- Headings say what the section is. No slogans.
- No "X, not Y" lines, no punchy fragments ("Ask anyway."), no lists of three for rhythm.
- Real names, places and what was fitted.
- Keep the clients' own words.
- **Real photos matter most.** The two stand-in photos look like renders. Plain phone photos of finished New Wings jobs will read as more human than anything in the text.

## Checked

- Lighthouse, phone and desktop: 100 / 100 / 100. SEO is 69 only because this host's own `robots.txt` blocks it on purpose.
- Type check: 0 errors.
- The Studio types pass.
