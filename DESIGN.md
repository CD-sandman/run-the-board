# Run the Board: design notes

The record of every design decision behind the game, so nothing depends on chat history. The code (`index.html`) is the source of truth for numbers; this file explains the *why*. Update it whenever a decision changes.

*Just a game. Not medical advice.*

## The game in one paragraph
You are the attending anesthesiologist running the OR board. Surgeons line up at the board; you send them to rooms, clear patients in pre-op, are present for induction and emergence, and do PACU post-op checks. Cases pay in anesthesia units shown as dollars. You spend money on upgrades and grow a one-room surgery center into a large academic medical center. Inspired by the owner's earlier game, Frostfin Harbor: walk around, stand on pads, unlock pads, helpers take jobs over.

## Ground rules (from the owner)
- **Fun, never punishing.** No crises, no desats, no codes, no patient harm; patients always do great. The worst outcome is a *slightly* grumpy surgeon who doesn't pay the +25% happy bonus. Rooms can pause ("Waiting for pre-op", "Waiting for a bed"), but nothing ever fails or is lost.
- **Realistic but simplified.** Real drug and equipment names, believable cases, forgiving math. The owner (an anesthesiologist) corrects anything off.
- **A busy start is OK.** The owner accepts that early in each building you do everything by hand ("that's the real world of being an anesthesiologist"); the reward is automation later.
- **Required realistic tasks get automated later, never stay chores forever.**
- **No money while the game is closed.** Demand grows with the department instead, so rooms are rarely idle.
- Plays on an iPhone first (portrait, safe areas), also fine on desktop. Light, friendly humor for everyone.

## Staffing and medical direction (CMS rules)
- An attending either **personally performs one case** or **medically directs up to 4 CRNA/AA rooms (1:4)**, never both at once.
  - The game starts with you doing your own case in Endo 1; buying Endo Room 2 brings CRNAs and you switch to directing.
- **Residents and fellows: 2:1** per attending (teaching rules).
- Medical direction requires **presence for induction and emergence**: the room pads mean "be there for induction / emergence".
- **Pay is the same total** whether you direct or do the case yourself. The owner asked to leave out QK/QX modifiers.
- **Teams, attendings arrive only when rooms need them**, weighted 0.5 per trainee room and 0.25 per CRNA/AA room, rounded up:
  - Surgery center partner (bought): Endo 1, Endo 2, Ortho, Eye.
  - Hospital partner (bought): Gen surg, ENT, Joints, Urology.
  - OB attending (hospital, arrives with the C-section room): C-section + labor epidurals.
  - Neuro attending: Spine, Neuro (residents).
  - Cardiac attendings: Heart room (resident), TAVR (resident), Heart/lung transplant (fellow), Cath lab (CRNA). **A second cardiac attending joins when the third room opens.**
  - Trauma attending: Trauma OR (resident) + Trauma resus bay.
  - Transplant attending: Liver (fellow) + Kidney (resident).
  - Academic OB attending: academic C-section + labor epidurals.
- **No dedicated single-room specialists**: the owner considers one attending for one room wasteful; subspecialty attendings cover pairs or groups.
- The player can **always step in** anywhere (induce, wake up, clear, discharge) even when someone else covers it. The owner loves this.
- Tap the top pill ("Directing 3/4", "Supervising 1/2", "Free to roam") to see **Who covers what**.

## Your jobs (pads)
| Job | Required? | Who automates it |
|---|---|---|
| Send surgeons from the board | Yes | A **doctor**, mid-building: OR director (surgery center, hospital), chief resident (academic), standing beside the Send pad. The owner: "should always be a doctor". The Send pad stays so you can still step in, same as Clear and Post-op. |
| Pre-op clearance (~1 s per patient) | Yes, patients wait in a pre-op bay until cleared. A waiting surgeon's first patient arrives in pre-op early and can be cleared before the surgeon is sent (green check); running rooms get bay priority and early patients use at most 2 of 3 bays, so pre-op can't jam | Pre-op nurse practitioner (center), Pre-anesthesia clinic (hospital), Pre-op resident team (academic). Trauma flights skip pre-op. |
| Induction / emergence presence | Yes, in rooms you cover | Partners and team attendings |
| PACU post-op check (~1 s per patient, one at a time) | Yes: the **anesthesia post-op check is a CMS condition of participation**, so it must be a doctor, not a protocol | Any partner/attending in that building between their room work. **ICU transfers stay automatic.** |
| Meetings (purple pad, C-suite) | Optional bonus | - |
| Teaching (blue pad, academic) | Optional bonus | - |

## PACU
- Nursing at **one PACU nurse per 2 beds**.
- Surgery center: 2 → 4 → 6 beds (Second / Third PACU nurse). Hospital: 4 → 8. Academic: 8 beds plus an 8-bed ICU (big cases go to the ICU).
- If PACU is full, the room pauses with the patient; it never deadlocks.

## Purchases
- Only the next 2 upgrades are shown. Rooms are bought at their door, skybridges at the gate, everything else at the **Department office**: two spots in the top-right corner of each lobby beside the OR board, each tagged Staff / Equipment / Building. The surgeon line sits left of the Send pad so its bubble doesn't cover it.
- Paying starts about a quarter second after you actually stop on a pad (pushing against a door counts as stopped; walking across costs nothing), fills in about 0.9 s, and keeps going smoothly until you step off.
- Every upgrade also raises prices 2%. The menu shows a "Coming up" list.

## Pay
(base units + time units) × unit value × bonuses. Time units: 1 per 15 case-minutes (rounded, minimum 1). Unit value starts near Medicare (~$22) and climbs toward commercial with upgrades (+2% each, payer contract +25%). Happy surgeon +25%. Flight cases ×2. Case real time ≈ 3 s + 0.12 s per case-minute.

### Cases and base units
| Case | Base | Case-min |
|---|---|---|
| Colonoscopy / screening colonoscopy / EGD | 4 / 3 / 5 | 25 / 20 / 15 |
| Knee scope / shoulder scope | 3 / 5 | 45 / 90 |
| Cataract | 4 | 15 |
| Lap chole / hernia / robotic hernia | 7 / 4 / 4 | 60 / 45 / 75 |
| Tonsillectomy | 5 | 30 |
| C-section / labor epidural (flat) | 7 / 5 + 2 | 60 / – |
| Total knee / total hip | 7 / 8 | 105 |
| Cysto / robotic prostatectomy | 3 / 7 | 15 / 180 |
| Lumbar fusion | 13 | 240 |
| Craniotomy | 11 | 240 |
| CABG | 18 | 240 |
| TAVR | **10 (placeholder, owner to confirm)** | 90 |
| Heart transplant / lung transplant (needs ECMO) | 20 / **20 (unverified)** | 360 |
| Cardiac cath / EP ablation | 7 / 7 | 60 / 180 |
| Trauma ex lap | 7 | 120 |
| Trauma resus airway (flat) | **3 (unverified; it's a procedure, not anesthesia time)** | – |
| Liver transplant / kidney transplant | 30 / 10 | 480 / 240 |

## Current upgrade list (step 1: 62 upgrades)
| # | Building | Upgrade | Bought at | Price | What it does |
|---|---|---|---|---|---|
| 1 | Surgery center | Endo Room 2 | Room door | $250 | Two CRNAs join. You stop doing your own case and direct both rooms. |
| 2 | Surgery center | Comfy clogs | Building | $500 | You walk faster. |
| 3 | Surgery center | Pre-op bay | Building | $610 | Cleared patients roll to the OR faster. |
| 4 | Surgery center | Ortho room | Room door | $700 | Knee and shoulder scopes, with a CRNA. |
| 5 | Surgery center | Second PACU nurse | Staff | $890 | PACU beds 3–4 open, one nurse for every two patients. |
| 6 | Surgery center | Video laryngoscope | Equipment | $1,000 | Faster inductions. |
| 7 | Surgery center | Eye room | Room door | $1,100 | Quick cataracts, with an AA. You now direct 4 of 4. |
| 8 | Surgery center | Lounge coffee machine | Building | $1,200 | Caffeine! You walk faster. |
| 9 | Surgery center | OR director | Staff | $1,300 | An attending runs the surgery center board for you. |
| 10 | Surgery center | Anesthesia tech | Staff | $1,400 | Restocks rooms. Faster turnovers. |
| 11 | Surgery center | Pre-op nurse practitioner | Staff | $1,600 | Clears surgery center patients in pre-op for you. |
| 12 | Surgery center | Billing office | Building | $2,000 | Cash goes straight to your wallet. Admin meetings start popping up. |
| 13 | Surgery center | Third PACU nurse | Staff | $2,150 | PACU beds 5–6 open. The surgery center PACU is full size. |
| 14 | Surgery center | Ondansetron + dexamethasone | Equipment | $2,300 | Less nausea, faster PACU discharge. |
| 15 | Surgery center | Vocera badges | Equipment | $2,500 | CRNAs call you the moment they're ready. Quicker inductions and wake-ups. |
| 16 | Surgery center | Ultrasound + block room | Room door | $3,100 | Nerve blocks: ortho and joints pay more and leave PACU sooner. |
| 17 | Surgery center | Front desk scheduler | Building | $3,800 | More surgeons and longer case lists. |
| 18 | Surgery center | First partner | Staff | $4,100 | A partner directs the surgery center and does its PACU post-op checks. |
| 19 | Surgery center | Hospital affiliation | Gate | $4,100 | Opens the skybridge to the community hospital. |
| 20 | Hospital | General surgery OR | Room door | $4,300 | Lap choles and hernias, with a CRNA. |
| 21 | Hospital | Sugammadex | Equipment | $4,500 | Much faster wake-ups. |
| 22 | Hospital | ENT room | Room door | $5,000 | Tonsillectomies, with a CRNA. |
| 23 | Hospital | Two more PACU nurses | Staff | $6,000 | The hospital PACU grows from 4 to 8 beds. |
| 24 | Hospital | C-section room | Room door | $7,400 | An OB attending covers L&D and helps with hospital post-op checks. |
| 25 | Hospital | Labor epidural cart | Equipment | $10,000 | Labor epidurals in L&D: steady pay. |
| 26 | Hospital | Total joints room | Room door | $13,000 | Knees and hips, with an AA. |
| 27 | Hospital | Patient warmers | Equipment | $16,000 | Warm, cozy patients leave PACU sooner. |
| 28 | Hospital | Parking deck | Building | $17,000 | More surgeons, longer lists. |
| 29 | Hospital | Hospital OR director | Staff | $21,000 | An attending runs the hospital board for you. |
| 30 | Hospital | Pre-anesthesia clinic | Room door | $22,000 | Patients are seen in clinic ahead of time: the hospital pre-op clears itself. Happier surgeons. |
| 31 | Hospital | TIVA pumps | Equipment | $23,000 | Smooth wake-ups, faster PACU. |
| 32 | Hospital | EVS team | Staff | $25,000 | Faster turnovers everywhere. |
| 33 | Hospital | Urology room | Room door | $26,000 | Cystos and robotic prostatectomies. |
| 34 | Hospital | Second partner | Staff | $28,000 | A partner directs the hospital ORs and helps with post-op checks. |
| 35 | Hospital | BIS monitors | Equipment | $29,000 | Faster wake-ups. |
| 36 | Hospital | Residency program | Staff | $31,000 | You start training residents. They staff the academic center, and you can teach. |
| 37 | Hospital | Doctors' lounge remodel | Building | $32,000 | Nap pods and snacks. You walk faster. |
| 38 | Hospital | Better payer contract | Building | $34,000 | Every unit pays 25% more. |
| 39 | Hospital | Surgical robot | Equipment | $36,000 | Robotic cases pay more. |
| 40 | Hospital | Academic merger | Gate | $38,000 | Opens the skybridge to the academic medical center. |
| 41 | Academic | ICU | Room door | $46,000 | Big cases recover in the ICU. Needed before the big rooms. |
| 42 | Academic | Spine OR | Room door | $48,000 | Lumbar fusions. A neuro attending and a resident arrive. |
| 43 | Academic | Neuro OR | Room door | $51,000 | Craniotomies. The neuro attending covers both rooms, 2:1. |
| 44 | Academic | Cell saver | Equipment | $54,000 | Spine, cardiac and transplant cases pay more. |
| 45 | Academic | Heart room | Room door | $60,000 | CABGs. A cardiac attending and a resident arrive. |
| 46 | Academic | TEE | Equipment | $73,000 | An echo cart in every heart room: faster and pays more. |
| 47 | Academic | Chief resident | Staff | $85,000 | Runs the academic board for you. |
| 48 | Academic | Pre-op resident team | Staff | $94,000 | Residents clear academic patients in pre-op for you. |
| 49 | Academic | TAVR room | Room door | $110,000 | TAVRs, with a resident. The cardiac attending covers both. |
| 50 | Academic | Trauma OR | Room door | $130,000 | Trauma ex laps. A trauma attending and a resident arrive. |
| 51 | Academic | Helipad | Building | $140,000 | Trauma flights land. Flight cases pay double. |
| 52 | Academic | Trauma resus bay | Room door | $140,000 | Trauma patients arrive for airways. The trauma attending covers it. |
| 53 | Academic | Liver transplant OR | Room door | $160,000 | Liver transplants. A transplant attending and a fellow arrive. |
| 54 | Academic | Golf cart | Building | $180,000 | Zoom around the whole campus. |
| 55 | Academic | Heart/lung transplant OR | Room door | $190,000 | Heart transplants, with a fellow. A second cardiac attending joins. |
| 56 | Academic | ECMO | Equipment | $200,000 | Unlocks lung transplants in the heart/lung room. |
| 57 | Academic | Kidney transplant OR | Room door | $240,000 | Kidney transplants, with a resident. |
| 58 | Academic | Cath lab | Room door | $260,000 | Caths and ablations, with a CRNA. The cardiac team now has 4 rooms. |
| 59 | Academic | Academic L&D | Room door | $270,000 | A C-section room, with its own OB attending. |
| 60 | Academic | Labor epidurals | Equipment | $290,000 | Academic labor epidurals: steady pay. |
| 61 | Academic | Simulation center | Building | $310,000 | Every helper works faster. |
| 62 | Academic | Grand rounds | Building | $330,000 | Your fame brings more surgeons. |

## Agreed next changes (not built yet, 2026-12-12)
Measured first: with one partner the surgery center rooms were in a case only 16% of the time and waited for a PACU bed 26% (PACU full of patients waiting for their post-op check); a test second partner raised output ~60% (hospital ~25%) and removed bed waits.
- **Surgery center expansion (shell space).** East of the building shows shell space with construction fencing until bought. Buying "Surgery center expansion" moves the east wall out; the lobby, OR row and hallway get longer and **Plastics** and **Hand** rooms appear in line after Eye, each with a CRNA. Not a side wing (owner: rooms off to the side defeat the purpose); the block room is not taken over.
- **Two partners in the surgery center, 1:3 each** across 6 rooms, sharing induction/emergence, PACU post-op checks and blocks. **No separate regional attending** (owner: that would be three people). Order (agreed): **during the hospital stage** — early in the hospital buy the Second surgery center partner (at the surgery center's Department office), a bit later the Surgery center expansion (Plastics + Hand). Both are bought back at the surgery center so the old building still has something to do; the two partners cover all 6 rooms so the new rooms never sit idle.
- **Block room becomes a shared job:** ortho, hand and plastics patients can get a block (pad in the block room) from either partner or the player; pays extra and shortens PACU stay.
- **Optional hires (option B):** a spot in each Department office for extra hires that can be bought any time and are never required or hinted; starts with a second partner for the hospital and academic center. A rotating PACU attending of the day was rejected.
- Proposed cases (owner to check): Hand: carpal tunnel 3 base/20 min, trigger finger 3/15, wrist ORIF 3/90. Plastics: breast augmentation 5/90, breast reduction 5/180, abdominoplasty 4?/180, rhinoplasty 5/120.

## Step 2 plan (not built yet)
- **Children's hospital:** peds team (2 peds ORs, mask inductions), peds cardiac team (peds cardiac OR + peds cath lab), peds MRI sedation, NICU cases.
- **Cancer / outpatient tower:** robotic oncology, thoracic (VATS, 15 base), breast (mastectomy 5, lumpectomy 3), IR suite (~6), advanced endoscopy (ERCP 6, EUS 5), robotic hysterectomy (8), colectomy (6).
- **Satellite campuses:** two small surgery centers across town by road, each run by a partner.
- **C-suite / admin floor:** executive offices for meetings; contracts and prestige upgrades.
- **The grand finale, at the very end of the game:** Endowed chair (+50%), Department named after you (+50%), Hospital named after you, Run the Board legend (everything ×2, confetti, trophy in the lounge).
- Target ~130 upgrades total (the owner is open to more). Same pattern in every new area: hands-on first, a doctor or team automates it mid-area.
- Other ideas discussed: per-specialty pairs of rooms for subspecialty attendings.

## Testing approach
A headless-browser auto-player follows the hint arrow and plays the whole game at high speed. Each change is checked for: zero console errors, no helper frozen or rescued, rooms rarely idle, sensible pacing (first upgrade ~45 s, early upgrades about a minute apart, late ones a few minutes; step 1 total ~2½ hours), plus phone-size screenshots. Prices were set from measured income at each stage.

## Publishing
- GitHub: `CD-sandman/run-the-board` (main branch), served by GitHub Pages at https://cd-sandman.github.io/run-the-board/.
- The owner plans to move it to **Netlify** once the kinks are worked out.
- Saves are per browser (localStorage key `rtb_save_v3`), so each player keeps their own game.
