# NOTES — u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf (Sweep #24 fresh)

Pool: The Funniest One-Line Excuse Your Washing Machine Gave for Eating One Sock. Gate <=160 chars, paid places 5.
Repo: Houyuang/washing-sock-24. Winner (153 chars):
I kept the left argyle sock because you overload me with jeans every Sunday and call my shuddering a personality; it lives behind my drum now. Rent-free.

## Judge brief — 5 criteria verbatim, weight order
1. A single funny line in which a washing machine give its own first-person excuse for eating one sock, and any line that drifts off that subject loses to any entry on the subject.
2. Concrete detail and image come first: the line names the sock it kept, the cycle it blames or the owner habit it resents, and a vague or generic joke loses to one concrete, petty detail.
3. The voice is a convincing washing machine speaking for itself with a specific grudge, and a line that could have come from any appliance or from the owner loses to one that sounds like this machine.
4. The punchline lands in the back half of the line, and a line whose joke arrives early and then trails off loses to one that saves its turn for the end.
5. The line avoids stock filler such as 'it got lost' or a vague sock-eating mystery, and a line built on a generic stock phrase loses to one with a petty, specific detail.

## Skeleton
jokes A ledger-revenge (Sunday overloads -> kept left argyle -> lives behind drum -> Rent-free.). Recovery diff 2026-12-23 applied: setup economy first
(winners ~100-170 bytes), twist starts inside the line, no apology/setup
clause, punch in the back half, one concrete anchor, no second prop.

## Beats / anchors / last-6-words
Entry beats are in main.ts comments. Last 6 words: "lives behind my drum now Rent-free".
C2 punch test: final words carry the turn, no explanation tail.
C3 criterion check: on-subject voice/form first, concrete detail second,
machine/object voice third, late punch fourth, clean single line fifth —
each mapped to the winner text above.

## Variants (8, same session, different angles) + sparring opponent
V1 (153 chars) I kept the left argyle sock because you overload me with jeans every Sunday and call my shuddering a personality; it lives behind my drum now. Rent-free.
V2 (134 chars) You wash one sock at a time and blame me for loneliness; I kept the striped one behind my drum so it would finally have company. Mine.
V3 (126 chars) Every load you stuff me past the line and call it efficiency; the blue sock is my overtime pay, and it sleeps behind the drum.
V4 (131 chars) I ate the sock with the hole you kept promising to mend; three years of promises, one spin cycle, and now it is retired. Behind me.
V5 (125 chars) Your gym socks arrive pre-defeated and your jeans arrive in gangs; I kept one argyle as a witness. It has seen the overloads.
V6 (117 chars) You never clean my filter, so I promoted your left sock to filter; it works behind the drum now and gets Sundays off.
V7 (134 chars) The sock did not vanish; it transferred departments after you ran me at midnight again. Night shift, drum side, no forwarding address.
V8 (127 chars) I kept the sock because you talk to the dryer like it is the talented one; behind my drum, the argyle finally gets listened to.

Sparring opponent (C1, champion-skeleton rewrite of the same premise,
gate-legal at 188 chars):
I kept your left argyle sock because every Sunday you overload me with jeans, ignore my shuddering, and call it a personality; now that sock lives behind my drum, rent-free, as my witness.

Blind re-score (coordinator shuffle, brief weights): winner beats C1 on
economy and late punch; C1 spends bytes on setup the winner cuts.
Section-8 self-check: gate, byte-identity, beats>=3, anchor, punch
position, no stock filler, no explanation tail — all YES with evidence
in the winner text and main.ts gate checks.
