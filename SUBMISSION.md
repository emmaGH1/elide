# submission: Elide

Drafts for the human to approve. Nothing here is posted or submitted by an agent without `allow:`.

## entry form (https://subq.ai/contextmax#entry-form)

| field | value |
|---|---|
| First name, last name, email, country | the human fills these in |
| Project name | Elide |
| Short description (488 of 500 characters) | Elide finds risk warnings a company quietly dropped from its annual report. Enter any US ticker: it loads five complete 10-Ks from the SEC into one SubQ Savant call (423,050 tokens for Boeing, nothing trimmed), finds warnings that vanished, and checks whether the issue still sits in the footnotes. Across five companies it found 15 dropped warnings, all confirmed in earlier filings; searching only the latest filings finds none. Spotting what's missing needs every year in view at once. |
| Public repo link | https://github.com/emmaGH1/elide |
| Link to your X post | after posting |
| Agree to the rules | the human ticks this |

Live app: https://elide-sec.vercel.app · Film: https://youtu.be/00vRZUNL-I4 · Deadline: Wed 16 Dec 2026, 8:59 a.m. WAT

## X post (upload the 1080p film file straight to the post)

In January, Boeing dropped a warning from its annual report: the one about the Alaska Airlines Flight 1282 lawsuits.

The lawsuits didn't go away. They're still in Note 23.

You can't search for a sentence that isn't there. So I built Elide.

Type any US ticker. It reads the company's last five 10-Ks in one @subquadratic Savant call. For Boeing that's 423,050 tokens, nothing trimmed.

5 companies, 15 deleted warnings found, all 15 confirmed in earlier SEC filings. All five audits cost 16 cents.

Try it: https://elide-sec.vercel.app
Code: https://github.com/emmaGH1/elide

#BuiltWithSavant #contest

## criteria

- **Use of long context:** a deleted sentence can't be retrieved from the latest filing, so every year has to be in view at once. Five whole 10-Ks, 328K to 677K tokens, in one request. Film 0:25 to 0:47 (https://youtu.be/00vRZUNL-I4?t=25), https://github.com/emmaGH1/elide/blob/main/evidence/baseline-verification.json
- **Technical execution:** live app, journey checks green on the deployed build, and it shows an error instead of a partial answer when a read fails. Film 1:51 (https://youtu.be/00vRZUNL-I4?t=111), https://github.com/emmaGH1/elide/blob/main/JUDGES.md
- **Usefulness:** any US company that files a 10-K, with links to the SEC filings on every finding. Try it: https://elide-sec.vercel.app
- **Originality:** checks deleted warnings against the latest footnotes, and separates deleted from moved. Film 1:03 (https://youtu.be/00vRZUNL-I4?t=63)
