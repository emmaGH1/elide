# submission: Elide

Drafts for the human to approve. Nothing here is posted or submitted by an agent without `allow:`.

## entry form (https://subq.ai/contextmax#entry-form)

| field | value |
|---|---|
| First name, last name, email, country | the human fills these in |
| Project name | Elide |
| Short description (488 of 500 characters) | Elide finds risk warnings a company quietly dropped from its annual report. Enter any US ticker: it loads five complete 10-Ks from the SEC into one SubQ Savant call (423,050 tokens for Boeing, nothing trimmed), finds warnings that vanished, and checks whether the issue still sits in the footnotes. Across five companies it found 15 dropped warnings, all confirmed in earlier filings; searching only the latest filings finds none. Spotting what's missing needs every year in view at once. |
| Public repo link | https://github.com/emmaGH1/elide |
| Link to your X post | https://x.com/_HEISEMMA/status/2132690439694090631 |
| Agree to the rules | the human ticks this |

Live app: https://elide-sec.vercel.app · Film: https://youtu.be/00vRZUNL-I4 · Deadline: Wed 16 Dec 2026, 8:59 a.m. WAT

## X post (upload the 1080p film file straight to the post)

in january, boeing dropped a warning from its annual report. it was about the lawsuits from alaska airlines flight 1282, the one where the door plug blew out.

the lawsuits didn't go away. they're still in note 23, deep in the footnotes. but search that filing for "flight 1282" and you get 0 results, because the footnote only calls it the "737-9 door plug accident".

this is the kind of problem retrieval can't fix. you can't retrieve a sentence that isn't there. to notice something is missing, you need every year in view at once.

so i stopped rationing tokens and built elide.

type any us ticker. it pulls the company's last five 10-ks straight from the sec and puts every page into one @subquadratic savant call. no chunking, no rag, no picking the pages that look important.

then it answers three things:
→ which warnings disappeared
→ which ones only moved or got reworded
→ which ones are gone from the front but still sitting in the footnotes

the receipts, across boeing, nvidia, tesla, supermicro and meta:
• 25 complete 10-ks, 2.31 million tokens, 0% trimmed
• 15 deleted warnings found, all 15 confirmed word for word in earlier sec filings
• searching only the latest filings finds 0 of those 15
• all five audits together: 16 cents

the part that surprised me is what happens after the read. all five filings stay cached, so you can just keep asking. my follow-up on boeing came back in 10.8 seconds with 423,040 of 423,086 tokens from cache.

a cold boeing read is about 4 cents, 25x less than the same tokens on claude haiku 5.5.

where it's still rough: savant put 2 of the 15 one filing year later than the last one that had the exact sentence. it's in the readme. and if a read fails, elide shows you an error, never a guess.

try it on a company you own, no login: https://elide-sec.vercel.app
code: https://github.com/emmaGH1/elide

built solo for the contextmaxxing competition.

#BuiltWithSavant #contest

## criteria

- **Use of long context:** a deleted sentence can't be retrieved from the latest filing, so every year has to be in view at once. Five whole 10-Ks, 328K to 677K tokens, in one request. Film 0:25 to 0:47 (https://youtu.be/00vRZUNL-I4?t=25), https://github.com/emmaGH1/elide/blob/main/evidence/baseline-verification.json
- **Technical execution:** live app, journey checks green on the deployed build, and it shows an error instead of a partial answer when a read fails. Film 1:51 (https://youtu.be/00vRZUNL-I4?t=111), https://github.com/emmaGH1/elide/blob/main/JUDGES.md
- **Usefulness:** any US company that files a 10-K, with links to the SEC filings on every finding. Try it: https://elide-sec.vercel.app
- **Originality:** checks deleted warnings against the latest footnotes, and separates deleted from moved. Film 1:03 (https://youtu.be/00vRZUNL-I4?t=63)
