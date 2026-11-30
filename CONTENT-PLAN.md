# Content plan: Murta for Governor

What to create in BackGold so the new site shows everything the old
one-page site showed. Follow it top to bottom in the BackGold app, signed in
to the **Justin Murta for WA Governor** organization. Every name here is
exact: the site's code reads the keys BackGold makes from these labels, so a
different label is a field the site never shows.

Every word below is copied from the old site (`public/index.html` and
`public/join/index.html` before this change), except the lines marked
**new**. Tick each item as it is entered. Once the campaign is editing in
BackGold, BackGold is the record and this file is history.

**Do not merge the pull request until sections 1 to 6 are entered.** The
live site is already a custom site on BackGold hosting, so the merge makes
this code live on governormurta.com at once. With no content entered, the
site would show an empty page.

## 0. Before entering anything

- [ ] **Which site.** Use **Elect Justin Murta (governormurta.com)**, site
      `e3bbc3eccfa70f0921db113075d2c949`: the one the repository's deploy
      token opens. Do not make a second site: another site cannot take the
      domain while this one holds it.
- [ ] **The site's name** is printed in titles, the footer heading and the
      nav's label. It is `Elect Justin Murta` today. The old site called
      itself `Murta for Governor`, so rename the site to that, unless the
      campaign prefers the current name.
- [ ] **No headless switch is needed.** The site already has a promoted
      deploy, so it takes a page at `/join`. If BackGold refuses the slug
      `join`, stop and tell the developer.
- [ ] **The legal line** comes from the organization's disclaimer in
      BackGold. It should read: `Paid for by Justin Murta for WA Governor,
      521 Newberg Rd, Snohomish, WA 98290`. The site draws it on every page.

## 1. Content types

Content → Types → New type. The key in brackets is what BackGold makes from
the plural name. If it shows a different key, stop and tell the developer.

### Site details `[site_details]`

Not routable. One entry. It holds what the nav, footer, hero and tour print
that no page section carries.

| Field label | Key | Kind | Note for the owner |
| --- | --- | --- | --- |
| Short name | `short_name` | Short text | The big word in the nav |
| Mark | `mark` | Short text | The letters in the gold hexagon. Leave the site's logo empty, or the logo replaces the hexagon |
| Tagline | `tagline` | Short text | The small line under the short name in the nav |
| Email | `email` | Short text | Printed in the footer as a mail link |
| Hotline | `hotline` | Short text | Printed as written. The site builds the call link from it |
| Footer blurb | `footer_blurb` | Long text | The paragraph in the footer |
| Hero figures | `hero_figures` | List | Up to three lines, each `value \| label`. A value of `{played}` is the number of counties marked Played |
| Tour lead | `tour_lead` | Long text | The paragraph beside the county counter |
| Liner notes | `liner_notes` | List | The footer's hidden track. Leave it empty and the hidden-track button goes away |

### Record `[record]`

Not routable. One entry a line of The Record (the timeline under the bio).
A section's own list holds 12 lines of 200 characters at most, and the
Record has 13, some longer, so it lives here instead.

| Field label | Key | Kind | Note for the owner |
| --- | --- | --- | --- |
| Year | `year` | Short text | As printed: `1996 – 2004`, `1990s` |
| Detail | `detail` | Long text | The line under the title |
| Order | `order` | Short text | A number. Lower comes first |

The entry's title is the line's title ("The Rebelz").

### Counties `[counties]`

Not routable. One entry a county. Marking a county played is an edit here.
The page updates within a minute, and no deploy is needed.

| Field label | Key | Kind | Note for the owner |
| --- | --- | --- | --- |
| Status | `status` | Choice: `Played`, `Up next` | Leave empty for a county not yet on the calendar |

The entry's title is the county's name, without "County". The site sorts
them A to Z and numbers them.

## 2. Entries

### Site details (1 entry)

| Field | Value |
| --- | --- |
| Title | Murta for Governor |
| Slug | `details` |
| Short name | Murta |
| Mark | JM |
| Tagline | for Governor · 2028 |
| Email | justinmurta@gmail.com |
| Hotline | (425) 377-6304 |
| Footer blurb | Libertarian for Governor of Washington, endorsed by the Libertarian Party of Washington. A Marine, a touring DJ, a 25-year insurance executive, and a dad from Snohomish running to turn Olympia's volume back toward the people. Every county. Every voice. |
| Hero figures | `39 \| Counties on the tour` · `{played} \| Counties played` · `34 \| Countries on stage` (three lines) |
| Tour lead | Thirty-nine counties. Every one of them gets a stop, a mic, and a straight answer. Tap your county to get told when Justin is coming to town. |

Liner notes, one line each, in this order:

1. The page opens on the last flashes of a set going dark. Scrolling brings the house lights up. Scroll back and they go down again.
2. Party mode: the disc in the nav, or the Konami code (↑↑↓↓←→←→BA).
3. Click the JM mark seven times. The crowd has opinions.
4. The gold line at the top is a playhead. The page is the record.
5. The stage lip under the hero opens the Pit. Sound on in party mode runs the Pit's beat, and the spectrum reads it live.
6. Every section is a track. TRK 01 runs exactly 3:39 for a reason.
7. Hover a county and the page tells you what's now playing.
8. The default donation is $39. One dollar per county.

### Counties (39 entries)

Status as the old site had it: **Snohomish** is `Played`, **King** is
`Up next`, and every other county is empty.

Adams · Asotin · Benton · Chelan · Clallam · Clark · Columbia · Cowlitz ·
Douglas · Ferry · Franklin · Garfield · Grant · Grays Harbor · Island ·
Jefferson · King · Kitsap · Kittitas · Klickitat · Lewis · Lincoln · Mason ·
Okanogan · Pacific · Pend Oreille · Pierce · San Juan · Skagit · Skamania ·
Snohomish · Spokane · Stevens · Thurston · Wahkiakum · Walla Walla · Whatcom ·
Whitman · Yakima

Slug each one the county's name in lower case with hyphens (`grays-harbor`).

## 3. Pages

Sites → the site → Pages. The sections are listed in order. **Layout** is
the one to pick in the section's settings, and **Band** is its ground. The
site draws the bands as black (Plain), near-black (Panel), black with gold
rules (Contrast) and white (Wash). Leave Bleed at **Full** for every section.

Three conventions the site reads:

- **`*gold*`**: in a headline, words between asterisks are drawn in gold.
- **Kicker `TRK 01 · 03:39`**: on the track sections, the part before `·`
  is the track number and the part after it is the duration on the right.
- **A line of links**: in a step's text, a paragraph that holds only links
  is drawn as buttons.

### Home · slug `home`

Search title: `Justin Murta for Governor · Washington 2028`
Description: `Justin Murta, Libertarian for Governor of Washington in 2028. Marine, DJ on stages in 34 countries, and a 25-year benefits executive taking the campaign to all 39 counties.`
Share image: upload `public/images/social-card.jpg` from the repository.

**1. Hero · Layout Cover · Band Plain**: the stage.

| Field | Value |
| --- | --- |
| Kicker | Justin Murta · Libertarian for Governor of Washington · 2028 |
| Headline | `Stoke the *Fire.*` |
| Line under it | A Marine. A DJ who has played **34 countries**. A benefits executive who has read every page of the fine print. A Libertarian from Snohomish who wants Olympia turned back toward the people who pay for it. Justin is going to **every one of Washington's 39 counties** to say it to your face. (the two bold parts in bold) |
| Button | Join the crew → `#join` |
| Second button | Register to vote → `#join` |
| Photo | upload `public/images/portrait.jpg` |
| Image alt | Justin Murta speaking into a microphone at a conference |

**2. Quote strip · Layout Ticker · Band Plain**: the LED marquee.

Heading: `Endorsements` (read aloud to screen readers, not shown).

| Quote | Attribution (the tag) |
| --- | --- |
| Libertarian Party of Washington | Endorsed |
| Libertarian for Governor | 2028 |
| Artist endorsement | Announcing |
| Artist endorsement | Announcing |
| Media endorsement | Announcing |
| Paperwork filed | PDC |
| Your name here | Join |

**3. About · Layout Letter · Band Wash**: TRK 01 opens.

| Field | Value |
| --- | --- |
| Kicker | TRK 01 · 03:39 |
| Heading | Who is Justin |
| Body | Most people running for governor have spent their lives in rooms you'll never be invited into. Justin spent his in a barracks, in a Seattle recording studio, on stadium stages on the far side of the world, and across the desk from small business owners trying to keep their people insured. He reads a room and he reads a contract, and he has been doing both for twenty-five years. |

**4. Issues · Layout Rows · Band Wash**: the bio trio. No kicker, heading
or lead.

| # | Note | Title | Body (keep the paragraph break) |
| --- | --- | --- | --- |
| 1 | 1996 – 2004 · United States Marine Corps | The Marine | He enlisted in the Marine Corps while finishing his degree and served eight years, from 1996 to 2004. Drawn to flying, he joined the Platoon Leaders Class (PLC) program on a fast track to rotary-wing (helicopter) aviation. PLC is an undergraduate commissioning program that trains college students to become Marine Corps officers over the summers, with no ROTC during the school year. He ultimately stepped off the officer track to focus on his music and professional careers, but he finished strong and was honorably discharged as a corporal. The Corps is where he learned the rule he still runs on: show up, do the job in front of you, and never leave anyone behind. |
| 2 | 1999 – today · 34 countries, 5 continents | The Musician | He started on violin and cut his first records at Rainstorm Studios in Seattle in 2001. His hip-hop group, The Rebelz, won the Seattle Emerging Artist Award, got picked up by NBC's HipHop Nation, and earned nominations for the Seattle Mayor's Achievement Award. He produced and toured the HipHop Handbook showcase for five years. ¶ In 2009, a tour stop in Vietnam turned into six years across Southeast Asia: headlining stadium and festival shows, appearing on the TV show HipHop Central, holding residencies at the Park Hyatt Saigon and the Altitude Sky Bar, and landing ambassador deals with Converse, Heineken, and Smirnoff. He has shared stages with Macklemore, CeeLo Green, Method Man, Armin van Buuren, and Nelly. Back home, he has been the resident DJ for KING 5 News and The DJ Sessions, and in 2020 he released the album *Fairytale*. You can still find him behind the turntables around the world. |
| 3 | 1999 – today · Employee benefits & health insurance | The Operator | More than 25 years in the business that decides whether a Washington family can see a doctor. He started as an account service rep at Healthcare Management Administrators in 1999, spent most of two decades at Benefits West, and is now Senior Vice President of Sales and Marketing at Acrisure. He has read every page the state makes an employer sign, and he has fought the status quo as insurance premiums have climbed year after year. ¶ Along the way, he built a music career on another continent, taught at a university in Saigon, and founded three companies of his own: Button Pushers Entertainment, Murta Services, and Heritage Compass. He has been on the statewide ballot twice for Insurance Commissioner, first as a Libertarian in 2016 and again in 2024. Washingtonians have already cast nearly 290,000 votes for him. In 2028, he runs for Governor as what he knows he has always been, a Libertarian, with the Libertarian Party of Washington's endorsement behind him. |

¶ marks a new paragraph. *Fairytale* is in italics.

**5. Stat cards · Layout Wall · Band Wash**: the figures.

Heading: `Justin by the numbers` (read aloud, not shown).

| Value | Label |
| --- | --- |
| 34 | Countries played |
| 8 | Years in the Corps |
| 25+ | Years in benefits |
| 6 | Years headlining Asia |
| 288,763 | Votes, two statewide runs |
| 39 | Counties, this time |

**6. About · Layout Books · Band Wash**: The Record.

Heading: `The Record` · Role: `Liner notes · public record`
Quote: `Every crowd tells you what it needs if you shut up long enough to hear it. Olympia stopped listening a long time ago.` · Quote source: leave empty.

The timeline itself is the **Record** type's entries (section 1), entered
in this order with Order 1 to 13. The section's own Credentials list stays
empty:

| Year | Label | Detail |
| --- | --- | --- |
| 1990s | Missouri to Redmond | Born in Missouri. Moved to Redmond, Washington as a high school freshman and graduated from East Lake High School in Sammamish. |
| 1998 | University of Missouri–Kansas City | Bachelor's degree in biology. |
| 1996 – 2004 | United States Marine Corps | Enlisted at 21. Corporal. Honorable discharge. |
| 1999 | Two careers start the same year | First sessions at Rainstorm Studios in Seattle. First job in health insurance at Healthcare Management Administrators. |
| 2003 | The Rebelz | Seattle Emerging Artist Award. Featured on NBC's HipHop Nation and in West Coast Performer. Nominated for Seattle Mayor's Achievement Awards. Produced and toured the HipHop Handbook showcase for the next five years. |
| 2005 | Bellevue College | TESOL teaching certificate, the credential that later put him in front of university classrooms in Vietnam. |
| 2009 – 2015 | Southeast Asia | Invited onto the TV show HipHop Central while on tour, then stayed. Headlined stadium and outdoor festival shows for nearly six years. Residencies at the Martini Bar, Park Hyatt Saigon and the Altitude Sky Bar, Sheraton Nha Trang. Brand ambassador for Converse, Heineken and Smirnoff. Taught at the University of Sunderland's Ho Chi Minh City campus and finished an MBA there in 2014. Volunteered with Saigon Children's Charity and Stop the Traffic. |
| 2015 | Home | Back to Washington. Senior Account Executive at Benefits West. Resident DJ for KING 5 News in Seattle and for The DJ Sessions; residencies at Angel of the Winds and Silver Reef casinos. |
| 2016 | First statewide run, as a Libertarian | Insurance Commissioner, the only minor-party candidate in the race. 99,181 votes on a $400 budget, running on insurance reform, market choice, and getting the state out of the way. |
| 2020 | Fairytale | Debut solo album, charted on US and world independent radio. The single "Are You Ready" featured Charlie Barrale and Ovylarock. |
| 2023 | Acrisure Benefits Group | Senior Vice President of Sales and Marketing. |
| 2024 | Second statewide run | Insurance Commissioner again, this time on the Republican line in a top-two primary. 189,582 votes, third of eight, on a platform of faster rate and product approvals and a modernized commissioner's office. Same ideas as 2016, bigger reach. |
| 2028 | Governor, Libertarian | Endorsed by the Libertarian Party of Washington. Paperwork filed. Thirty-nine counties to go. He lives in Snohomish with his wife Rafaelia and their two daughters. |

**7. Portfolio · Layout Strip · Band Plain**: On Stage.

| Field | Value |
| --- | --- |
| Kicker | TRK 02 · Media |
| Heading | On Stage |
| Body | Photos from the road: behind the decks, and in black tie with the Corps. |
| Client label | Follow the tour (draws the Utility menu under the photos, see section 5) |

| # | Image | Title (caption) | Summary (alt text) | Link | Kind (button words) |
| --- | --- | --- | --- | --- | --- |
| 1 | upload `public/images/behind-the-decks.jpg` | Behind the decks | Justin Murta DJing in front of a video wall showing his name | `https://www.youtube.com/@JustinMurta` | Watch on YouTube |
| 2 | upload `public/images/marine-corps-ball.jpg` | Marine Corps Ball | Justin Murta in black tie in front of the Marine Corps and American flags | | |

**8. Map · Layout Directory · Band Panel**: the 39 County Tour. Its lead is
the details entry's Tour lead, and its counties are the Counties type.

| Field | Value |
| --- | --- |
| Kicker | TRK 03 · Live |
| Heading | The 39 County Tour |
| Lit label | Played |
| Starting label | Up next |
| Dark label | Your county |

**9. Issues · Layout Cards · Band Wash**: The Set.

Kicker: `TRK 04 · 04 Planks` · Heading: `The Set`
Lead: `Four things a Libertarian governor will say in every county. The full platform lands with the announcement; these are the headliners.`

| # | Note | Title | Body |
| --- | --- | --- | --- |
| 1 | Your paycheck | Affordability first | Washington takes more from working families every year and delivers less. Justin will open every line of the budget, kill the programs that only exist to employ their own administrators, and push the savings back to you. |
| 2 | Your rights | Leave people alone | What you grow, carry, say, and build on your own land is yours. Government's job is to protect that, and to stay out of the way when it isn't asked. |
| 3 | Your business | Open for business | Every county on the tour has a shop that closed because the permit cost more than the lease. Justin will cut the permit maze and the B&O tax burden on the smallest operators first. |
| 4 | Your home | Build, baby, build | Washington is short hundreds of thousands of homes, and the state wrote most of the rules that keep them from being built. Justin wants them built. |

**10. Issues · Layout Drawer · Band Plain**: Voices of Washington and the
Pit. The first row is the hotline and the second the Pit. BackGold's icon
list has no phone or pads, so leave Icon empty.

Kicker: `TRK 05 · Open mic` · Heading: `Voices of Washington`
Lead: `Leave Justin a message. Say your county and say your piece. The messages become the raw material of the campaign's music, and the best of them end up in the track.`

| # | Icon | Title | Body | Includes (one line each) | Note |
| --- | --- | --- | --- | --- | --- |
| 1 | (empty) | The hotline | (empty; the number is the details entry's Hotline) | Call. Justin's voice answers and asks for your county. · Say what you want the next governor to hear. Thirty seconds is plenty. · Your message lands on the campaign's desk. The ones that make the cut get played, sampled, and credited. | By leaving a message you agree the campaign may use your voice in campaign media |
| 2 | (empty) | The Pit | Under this stage there's a sampler. Eight pads, a beat, a mixer, and a master chain. Load any voicemail onto a pad and play it in time with the beat. Everything is built in the browser; nothing is uploaded until you say so. | Keys 1 to 8 hit the pads. Space runs the beat. Shift flips a hit in reverse. · Plug in a pad controller and it just works. · Record a take and hand it to the campaign. | Open the Pit |

**11. Issues · Layout Numbered · Band Panel**: Get on the Stage.

Kicker: `TRK 06 · 03 steps` · Heading: `Get on the Stage`
Lead: `Three steps. Two of them take under five minutes. The third is the rest of the campaign.`

Step 1. Title: `Be registered` · Note: `Check first, then register`
Body, two paragraphs:
> Washington votes by mail, and registration takes a few minutes at VoteWA.
>
> [Check my registration](https://voter.votewa.gov) [Register at VoteWA](https://olvr.votewa.gov)

Includes:
- Online needs a WA driver license, permit, tribal ID or state ID.
- Online and mail deadline: 8 days before an election.
- Missed it? Register in person at your county elections office through Election Day.
- 16 and 17? You can pre-register now as a Future Voter.

Step 2. Title: `Join the party` · Note: `Not required to vote for Justin`
Body, two paragraphs:
> Washington has no party registration. You never declare a party to vote, and the primary is top-two. So "joining" means becoming a member of the Libertarian Party of Washington, Justin's party and the first to endorse him.
>
> [Join LPWA](https://donate.lp.org/?Source=LPwebsite&mode=UMP&state=WA) [Walk me through it](https://governormurta.com/join)

Includes:
- Membership supports ballot access and county organizing.
- Members get the tour schedule first.

Step 3. Title: `Join the crew` · Body: **new** `Get on the list for the 39 County Tour. The sign-up form is right below.`

**12. Form · Layout Wide · Band Panel**: the "Join the crew" sign-up.
Choose the form the old site already used (its frame address ends in
`FormBlock-7d443271a9bfa5f1723b4779367d4ed7`). Keep its fields, tags and
texting consent as they are. The site hides this section's heading because
the form shows its own.

**13. Donate · Layout Story · Band Contrast**: choose the donation form the
old site already used (its frame address held
`a511d5dbe6b63746ceea69d1270768c2`), with its default of $39.

| Field | Value |
| --- | --- |
| Heading | Energy creates movement. |
| Story headline | Bring the energy |
| Story body | Every movement starts as energy. Yours puts gas in the tank, a PA in the room, and Justin in front of all 39 counties. No corporate money, no PAC puppetry. Just people adding their energy until the whole state is moving. |

### Join the Party · slug `join`

Search title: `Join the Party · Murta for Governor · Washington 2028`
Description: `Become a member of the Libertarian Party of Washington in five minutes. One form, four steps, walked through track by track.`
Share image: the same social card.

**1. Hero · Layout Statement · Band Plain**

| Field | Value |
| --- | --- |
| Kicker | Bonus track · Libertarian Party of Washington |
| Headline | `Get on the *guest list.*` |
| Line under it | Justin's on the ballot because Libertarians put him there. Becoming one takes about five minutes and one form. Scroll through the set and you'll know every step before you click. |
| Button | Play the set → `#set` |
| Second button | Skip to join → `https://donate.lp.org/?Source=LPwebsite&mode=UMP&state=WA` |

**2. Stat cards · Layout Row · Band Plain**

Heading: `At a glance` (read aloud, not shown) · Tiles: `01` Form · `04` Steps · `~05` Minutes

**3. Issues · Layout Steps · Band Panel**: The Membership Set. The **Icon**
picks the drawn screen on the deck beside each step.

Kicker: `TRK 00–05 · 05:00` · Heading: `The Membership Set`

| # | Icon | Title | Body (bold in **bold**) | Includes | Note |
| --- | --- | --- | --- | --- | --- |
| 0 | `intro` | Energy creates movement. Members make it last. | Washington has no party registration, so you never declare a party to vote. **Membership is how you actually join**: you fund the ballot line, get a vote inside the party, and plug into the people organizing your county. | | Not required to vote for Justin |
| 1 | `join` | Hit "Join the Party." | The button takes you to the Libertarian Party's official signup form with **Washington already selected**. | One form covers both the national party and the LPWA. · No second signup, no separate state form. | Secure form · donate.lp.org |
| 2 | `about` | Tell them who you are. | Name, email and mailing address. Your address places you in your county and district, so local Libertarians can find you when there's work to do. ¶ [Check my voter registration](https://voter.votewa.gov) | This is party membership, not voter registration. · Nothing about your ballot changes. | |
| 3 | `pledge` | Check one box. | Members certify that they oppose initiating force to achieve political or social goals. **That's the whole creed.** ¶ Leave people alone. Everything else, you're free to argue about. Most of us do. | | |
| 4 | `dues` | Choose your dues. | The party takes no tax money. Dues pay for ballot access, candidate support and the paperwork that keeps a third party on the ballot. | Pay yearly or monthly. · Every level makes you a full member. | |
| 5 | `encore` | You're in. Bring the energy. | Watch for your confirmation email. Then get loud: | Join the LPWA Discord and find your county. · Join Justin's crew and get on the 39 County Tour. · Tell one friend. Then another. | |

**4. Call to action · Layout Banner · Band Contrast · Bleed Full**: the drop.

| Field | Value |
| --- | --- |
| Eyebrow | The drop |
| Heading | `Five minutes. *One form.*` |
| Body | Join the Libertarian Party of Washington and help keep a real choice on the ballot in 2028. ¶ Membership is processed by the Libertarian National Committee for the Libertarian Party of Washington. (the second paragraph is drawn as fine print) |
| Donate button text | Join the Party → |
| Donate link | `https://donate.lp.org/?Source=LPwebsite&mode=UMP&state=WA` |
| Volunteer button text | LPWA Discord |
| Volunteer link | `https://discord.com/invite/fCzHyXxCfK` |

## 4. Forms

No new forms. Sections 12 and 13 of the home page place the two the old site
already used, so sign-ups and gifts keep landing where they do today.

## 5. Menus

Sites → the site → Menus. An outside address must be a whole `https://` or
`mailto:` address, so the links to the home page's sections are written in
full.

| Menu | Label | Goes to | Header button |
| --- | --- | --- | --- |
| Primary | Justin | `https://governormurta.com/#about` | |
| Primary | Media | `https://governormurta.com/#stage` | |
| Primary | 39 Counties | `https://governormurta.com/#tour` | |
| Primary | The Set | `https://governormurta.com/#set` | |
| Primary | Voices | `https://governormurta.com/#voices` | |
| Primary | Join | `https://governormurta.com/#join` | |
| Primary | Donate | `https://governormurta.com/#donate` | **yes** |
| Footer | **Pages** (a group) | | |
| Footer · Pages | Justin | `https://governormurta.com/#about` | |
| Footer · Pages | The 39 County Tour | `https://governormurta.com/#tour` | |
| Footer · Pages | The Set | `https://governormurta.com/#set` | |
| Footer · Pages | Voices of Washington | `https://governormurta.com/#voices` | |
| Footer · Pages | Join the crew | `https://governormurta.com/#crew` | |
| Footer · Pages | Join the Party | Page: Join the Party | |
| Footer · Pages | Donate | `https://governormurta.com/#donate` | |
| Footer | **Vote** (a group) | | |
| Footer · Vote | Check registration | `https://voter.votewa.gov` | |
| Footer · Vote | Register online | `https://olvr.votewa.gov` | |
| Footer · Vote | WA Secretary of State | `https://www.sos.wa.gov/elections` | |
| Footer · Vote | Libertarian Party of WA | `https://lpwa.org` | |
| Utility | Instagram @djjustinmurta | `https://www.instagram.com/djjustinmurta/` | |
| Utility | Instagram @electjustinmurta | `https://www.instagram.com/electjustinmurta/` | |
| Utility | TikTok @djjustinmurta | `https://www.tiktok.com/@djjustinmurta` | |
| Utility | Facebook · Elect Justin Murta | `https://www.facebook.com/electjustinmurta/` | |
| Utility | Facebook · DJ Justin Murta | `https://www.facebook.com/justinmurta1` | |
| Utility | YouTube @JustinMurta | `https://www.youtube.com/@JustinMurta` | |
| Utility | SoundCloud | `https://soundcloud.com/justinmurta` | |
| Utility | Spotify | `https://open.spotify.com/artist/5ILa3CPbsDyqkhzRdQImpq` | |
| Utility | X @justinmurta1 | `https://twitter.com/justinmurta1` | |
| Utility | LinkedIn | `https://www.linkedin.com/in/justinmurta` | |
| Utility | justinmurta.com | `https://www.justinmurta.com` | |

The section addresses (`#about`, `#stage`, `#tour`, `#set`, `#voices`,
`#join`, `#crew`, `#donate`) are the old site's, so links people already
shared keep landing in the right place. The site gives each one to a section
by its type and layout, not by its words (README, "Section addresses").

## 6. Brand and social links

On the site's settings:

- [ ] **Logo: leave empty.** With no logo the nav draws the gold JM hexagon
      from the details entry. A logo replaces the hexagon.
- [ ] **Favicon**: upload `public/favicon.svg` (or the PNG of it).
- [ ] **Brand colors**: anything. The site's look is fixed in code (black,
      white, gold), so these only color BackGold's own pages and frames. Set
      gold `#C9A227` as primary to keep those in step.
- [ ] **Social links, in this order** (the hero shows the first six, and the
      footer shows all of them):

| Platform | Address |
| --- | --- |
| Instagram | `https://www.instagram.com/djjustinmurta/` |
| TikTok | `https://www.tiktok.com/@djjustinmurta` |
| Facebook | `https://www.facebook.com/electjustinmurta/` |
| YouTube | `https://www.youtube.com/@JustinMurta` |
| SoundCloud | `https://soundcloud.com/justinmurta` |
| Spotify | `https://open.spotify.com/artist/5ILa3CPbsDyqkhzRdQImpq` |
| X | `https://twitter.com/justinmurta1` |
| LinkedIn | `https://www.linkedin.com/in/justinmurta` |

- [ ] **Default share image** (SEO): upload `public/images/social-card.jpg`,
      alt `Justin Murta for Governor, Stoke the Fire.`

## 7. Redirects

None needed. The old site had two addresses, `/` and `/join/`, and both
still answer. `/donate` keeps forwarding to `https://give.governormurta.com`
from the site's code. Any other old address now shows the 404 page instead
of bouncing to the home page.

## Not carried over

The same list is in the pull request under "Differences".

- The **"Join the crew" button on /join's finale**. A call to action holds
  two buttons, so the drop keeps "Join the Party →" and "LPWA Discord".
  Footer · Pages links to the crew form.
- The **per-step durations on /join** (`00:30`, `01:30`, …). Each step's
  track number (`TRK 01`) is still drawn.
- **/join's own nav** (Justin · The Set · Get on the Stage · a Join LPWA
  button). It now shares the site's nav and footer.
- **The crew form beside steps 1 and 2.** On the old page the form was the
  third column of "Get on the Stage". It is now its own section, under the
  steps.
- **The donate section's two columns** (words left, checkout right). It is
  now BackGold's donate frame with its story, drawn by BackGold, on the gold
  dance floor.
- **Part-bold marquee items** ("**Libertarian** for Governor"). Each item is
  now one style.
