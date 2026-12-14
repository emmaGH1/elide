# python3 src/sheets.py  (run from video/storyboard/r5): builds pairs/*.png and sheet-*.jpg from frames/ and before/
from PIL import Image, ImageDraw, ImageFont
B='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf';R='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
fb=ImageFont.truetype(B,26);fm=ImageFont.truetype(B,16);fs=ImageFont.truetype(R,14);fp=ImageFont.truetype(B,22);fq=ImageFont.truetype(R,17)
NAVY=(10,26,92);BLUE=(30,60,200);ACC=(255,107,26);SKY=(238,243,255)
def pair(before,after,title,out):
    S=Image.new('RGB',(1280,470),SKY);d=ImageDraw.Draw(S);d.text((20,16),title,fill=NAVY,font=fp)
    for k,(f,l,c) in enumerate([(before,'BEFORE · r4',NAVY),(after,'AFTER · r5 storyboard',BLUE)]):
        x=13+k*647;S.paste(Image.open(f).convert('RGB').resize((620,349)),(x,56))
        d.rectangle([x,405,x+620,439],fill=c);d.text((x+10,412),l,fill='white',font=fq)
    S.save(out)
def wrap(d,t,font,w):
    out=[];line=''
    for word in t.split():
        if d.textlength(line+' '+word,font=font)>w and line: out.append(line);line=word
        else: line=(line+' '+word).strip()
    return out+[line]
def sheet(title,sub,cells,out,cols=4,w=440):
    h=w*9//16;ch=h+92;rows=(len(cells)+cols-1)//cols
    S=Image.new('RGB',(cols*(w+20)+20,110+rows*(ch+16)),SKY);d=ImageDraw.Draw(S)
    d.text((20,18),title,fill=NAVY,font=fb);d.text((20,56),sub,fill=BLUE,font=fm)
    for k,(path,lab,note) in enumerate(cells):
        x=20+(k%cols)*(w+20);y=96+(k//cols)*(ch+16)
        S.paste(Image.open(path).convert('RGB').resize((w,h)),(x,y));d.rectangle([x,y+h,x+w,y+ch],fill='white')
        d.text((x+8,y+h+6),lab,fill=ACC if lab.startswith('shared') else BLUE,font=fm)
        for i,l in enumerate(wrap(d,note,fs,w-16)[:3]): d.text((x+8,y+h+28+i*18),l,fill=NAVY,font=fs)
    S.save(out,quality=88)
f='frames/';b='before/'
P=[('results','r4-style-52.5','X_results','Results page · 52.5 s'),('card','r4-style-58.5','X_card','Risk card · 58.5 s'),('moved','r4-style-66.5','X_moved','“Moved, not deleted” · 66.5 s'),
('question','r4-style-80.9','X_question','Question panel + Ask Savant · 80.9 s (stopwatch removed)'),('answer','r4-style-88.5','X_answer','Payoff answer · 88.5 s'),('receipt','r4-style-100.5','X_receipt','Receipt · 100.5 s'),
('failclosed','r4-style-116.5','X_fail','Fail-closed · 116.5 s'),('five','r4-style-138.5','X_five','Five companies · 138.5 s'),('outro','r4-style-150.5','X_outro','Outro · 150.5 s'),
('split','r4-intro-21.4','S3','Paper split · 20.8–21.9 s (r4 blue cover → r2 motion, no cover)'),('payoff-flood','r4-pay-82.3','P1','~1:22 · the flood out of Ask Savant'),('payoff-lock','r4-pay-84.1','P2','~1:24 · the needle locks on “later”')]
for n,bf,af,t in P: pair(b+bf+'.png',f+af+'.png',t,f'pairs/{n}.png')
shared=[(f+'S2.png','shared · S2 19.78 s','“never”: the reading rule stops on the paragraph break.'),(f+'S3.png','shared · S3 20.82 s','“taken out”: the page splits; camera pans + zooms on the text.'),(b+'r4-mark-23.6.png','shared · s04 22.0–24.8 s','“so we built Elide”: mark draws on cobalt (unchanged).')]
A=[(f+'A1.png','A1 · 0.0–1.1 s','Find bar already typing “Flight 1282” in the FY2024 10-K on sec.gov: 1/3 hits. Keys from frame 0.'),
(f+'A2.png','A2 · 2.50 s “dropped”','Tab to FY2025, same search: 0/0. Punch-zoom ×2.3 onto the find bar in 4 frames. The hook.'),
(f+'A3.png','A3 · 3.4–6.2 s','Pull back: both filings side by side on cobalt. FY2024 sentence highlighted; FY2025 seam marked.'),
(f+'A4.png','A4 · 6.2–11.3 s · the plane','The warm-lit plane slaps on as a die-cut sticker; flight tag pops on “Alaska”.'),
(f+'A5.png','A5 · 12.26–13.6 s','“didn’t go away”: find “door plug”, hits step 1→9, land 9/9 in Note 23 on “away”.'),
(f+'A6.png','A6 · 14.90 s “Note 23”','Punch-in on Note 23 – Legal Proceedings; the sentence fills accent.'),
(f+'A7.png','A7 · 17.5 s','Browser chrome falls away; the FY2025 Item 1A page is left alone → split.')]+shared
Bc=[(f+'B1.png','B1 · 0.0–0.9 s','Cold open: the plane crosses a white sky; its contrail writes the real FY2024 sentence.'),
(f+'B2.png','B2 · 1.14 s “January”','Camera tracks; “January 5, 2024” lands in accent as the voice says January.'),
(f+'B3.png','B3 · 2.50 s “dropped”','Pull back; a gust blows the sentence away from the left. The plane exits.'),
(f+'B4.png','B4 · 3.4–6.2 s','The sky was the page: FY2025 Item 1A, a dashed slot where the sentence was.'),
(f+'B5.png','B5 · 6.2–10.2 s · the plane','Hard cut to cobalt: the plane up close, warm-lit, “the lawsuits” in white.'),
(f+'B6.png','B6 · 13.7–16.4 s','The vapour settles into Note 23 of the same filing; accent fill on “Note 23”.')]+shared
C=[(f+'C1.png','C1 · 0.0–1.9 s','Top-down on a cobalt cutting mat: a blue marker is already looping the FY2024 sentence.'),
(f+'C2.png','C2 · 2.50 s “dropped”','The FY2025 page slides over; accent sticky slaps on: “Flight 1282” 0 results.'),
(f+'C3.png','C3 · 6.2–11.3 s · the plane','The warm-lit plane as a print, paper-clipped to the page.'),
(f+'C4.png','C4 · 14.90 s “Note 23”','Page 114, Note 23 – Legal Proceedings: accent highlighter, sticky “still here.”'),
(f+'C5.png','C5 · 17.5 s','Everything slides off; one latest page left → split.')]+shared
sheet('Intro concept A · “Ctrl+F” (recommended)','A creator’s screen recording on the real SEC filings: 1/3 → 0/0 → 9/9 in Note 23. No new voice line (+0.0 s).',A,'sheet-A-ctrlf.jpg')
sheet('Intro concept B · “Contrail”','A plane writes the warning across the sky; on “dropped” the wind takes it. No new voice line (+0.0 s).',Bc,'sheet-B-contrail.jpg')
sheet('Intro concept C · “The desk”','Top-down: printed filings on a cobalt cutting mat, blue marker, accent sticky notes. No new voice line (+0.0 s).',C,'sheet-C-desk.jpg')
X=[(f+'S1.png','S1 · 17.5–19.7 s','Reading rule scans down the latest page; camera drifts right→left.'),(f+'S2.png','S2 · 19.78 s “never”','Rule stops on the paragraph break, turns accent. Zoom 1.0→1.08.'),(f+'S3.png','S3 · 20.82 s “taken out”','Page splits at the break; pan continues; zoom 1.12.'),(f+'S4.png','S4 · 21.1–21.9 s','Halves drift wide; zoom 1.18 on text. No blue cover. Cobalt only at 22.0.'),
(b+'r4-style-80.9.png','Ask Savant · BEFORE 80.9 s','Stopwatch “0.3 s” beside the button.'),(f+'X_question.png','Ask Savant · AFTER 80.5 s','Button only. The count is born in the flood (P2).'),(f+'P1.png','P1 · 82.2 s','Cobalt floods out of the button. Sound: 2-air-swell at 81.75 (rec.).'),(f+'P2.png','P2 · 84.06 s “later”','Needle locks on 10.8. Mark-lock hit removed.'),
(f+'X_subs.png','Subtitles','Plain, 40 px, baseline y=1026 @1080. No halo, no dim words.')]+[('pairs/'+n+'.png',t,'') for n,t in [('results','Results page'),('card','Risk card'),('moved','Moved, not deleted'),('answer','Payoff answer'),('receipt','Receipt'),('failclosed','Fail-closed'),('five','Five companies'),('outro','Outro')]]
sheet('r5 · changed scenes','Global style: cobalt + white + navy text, ONE accent (flare orange #FF6B1A, the plane’s own light). No grey, no subscript.',X,'sheet-changes.jpg')
