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

## Current upgrade list (step 1: 63 upgrades)
| # | Building | Upgrade | Bought at | Price | What it does |
|---|---|---|---|---|---|
| 1 | Surgery center | Endo Room 2 | Room door | $250 | Two CRNAs join. You stop doing your own case and direct both rooms. |
| 2 | Surgery center | Comfy clogs | Building | $490 | You walk faster. |
| 3 | Surgery center | Pre-op bay | Building | $600 | Cleared patients roll to the OR faster. |
| 4 | Surgery center | Ortho room | Room door | $690 | Knee and shoulder scopes, with a CRNA. |
| 5 | Surgery center | Second PACU nurse | Staff | $860 | PACU beds 3–4 open, one nurse for every two patients. |
| 6 | Surgery center | Video laryngoscope | Equipment | $980 | Faster inductions. |
| 7 | Surgery center | Eye room | Room door | $1,100 | Quick cataracts, with an AA. You now direct 4 of 4. |
| 8 | Surgery center | Lounge coffee machine | Building | $1,200 | Caffeine! You walk faster. |
| 9 | Surgery center | OR director | Staff | $1,300 | An attending runs the surgery center board for you. |
| 10 | Surgery center | Anesthesia tech | Staff | $1,400 | Restocks rooms. Faster turnovers. |
| 11 | Surgery center | Pre-op nurse practitioner | Staff | $1,500 | Clears surgery center patients in pre-op for you. |
| 12 | Surgery center | Billing office | Building | $1,900 | Cash goes straight to your wallet. Admin meetings start popping up. |
| 13 | Surgery center | Third PACU nurse | Staff | $2,100 | PACU beds 5–6 open. The surgery center PACU is full size. |
| 14 | Surgery center | Ondansetron + dexamethasone | Equipment | $2,200 | Less nausea, faster PACU discharge. |
| 15 | Surgery center | Vocera badges | Equipment | $2,400 | CRNAs call you the moment they're ready. Quicker inductions and wake-ups. |
| 16 | Surgery center | Ultrasound + block room | Room door | $2,800 | Place nerve blocks here: blocked ortho, hand and plastics patients pay more and leave PACU sooner. Partners help once hired. |
| 17 | Surgery center | Front desk scheduler | Building | $3,400 | More surgeons and longer case lists. |
| 18 | Surgery center | First partner | Staff | $3,900 | A partner directs the surgery center and does its PACU post-op checks. |
| 19 | Surgery center | Hospital affiliation | Gate | $4,100 | Opens the skybridge to the community hospital. |
| 20 | Hospital | General surgery OR | Room door | $4,200 | Lap choles and hernias, with a CRNA. |
| 21 | Hospital | Sugammadex | Equipment | $4,400 | Much faster wake-ups. |
| 22 | Hospital | ENT room | Room door | $4,700 | Tonsillectomies, with a CRNA. |
| 23 | Hospital | Two more PACU nurses | Staff | $5,300 | The hospital PACU grows from 4 to 8 beds. |
| 24 | Hospital | C-section room | Room door | $6,300 | An OB attending covers L&D and helps with hospital post-op checks. |
| 25 | Hospital | Labor epidural cart | Equipment | $7,900 | Labor epidurals in L&D: steady pay. |
| 26 | Surgery center | Second surgery center partner | Staff | $11,000 | Two partners share the surgery center, 1:2: they split induction and wake-ups, PACU post-op checks, blocks and breaks. |
| 27 | Hospital | Total joints room | Room door | $13,000 | Knees and hips, with an AA. |
| 28 | Hospital | Patient warmers | Equipment | $17,000 | Warm, cozy patients leave PACU sooner. |
| 29 | Hospital | Parking deck | Building | $21,000 | More surgeons, longer lists. |
| 30 | Hospital | Hospital OR director | Staff | $22,000 | An attending runs the hospital board for you. |
| 31 | Hospital | Pre-anesthesia clinic | Room door | $23,000 | Patients are seen in clinic ahead of time: the hospital pre-op clears itself. Happier surgeons. |
| 32 | Hospital | TIVA pumps | Equipment | $25,000 | Smooth wake-ups, faster PACU. |
| 33 | Hospital | EVS team | Staff | $26,000 | Faster turnovers everywhere. |
| 34 | Hospital | Urology room | Room door | $28,000 | Cystos and robotic prostatectomies. |
| 35 | Hospital | Second partner | Staff | $29,000 | A partner directs the hospital ORs and helps with post-op checks. |
| 36 | Hospital | BIS monitors | Equipment | $31,000 | Faster wake-ups. |
| 37 | Hospital | Residency program | Staff | $32,000 | You start training residents. They staff the academic center, and you can teach. |
| 38 | Hospital | Doctors' lounge remodel | Building | $34,000 | Nap pods and snacks. You walk faster. |
| 39 | Hospital | Better payer contract | Building | $36,000 | Every unit pays 25% more. |
| 40 | Hospital | Surgical robot | Equipment | $37,000 | Robotic cases pay more. |
| 41 | Hospital | Academic merger | Gate | $43,000 | Opens the skybridge to the academic medical center. |
| 42 | Academic | ICU | Room door | $47,000 | Big cases recover in the ICU. Needed before the big rooms. |
| 43 | Academic | Spine OR | Room door | $50,000 | Lumbar fusions. A neuro attending and a resident arrive. |
| 44 | Academic | Neuro OR | Room door | $53,000 | Craniotomies. The neuro attending covers both rooms, 2:1. |
| 45 | Academic | Cell saver | Equipment | $57,000 | Spine, cardiac and transplant cases pay more. |
| 46 | Academic | Heart room | Room door | $67,000 | CABGs. A cardiac attending and a resident arrive. |
| 47 | Academic | TEE | Equipment | $79,000 | An echo cart in every heart room: faster and pays more. |
| 48 | Academic | Chief resident | Staff | $89,000 | Runs the academic board for you. |
| 49 | Academic | Pre-op resident team | Staff | $100,000 | Residents clear academic patients in pre-op for you. |
| 50 | Academic | TAVR room | Room door | $120,000 | TAVRs, with a resident. The cardiac attending covers both. |
| 51 | Academic | Trauma OR | Room door | $130,000 | Trauma ex laps. A trauma attending and a resident arrive. |
| 52 | Academic | Helipad | Building | $140,000 | Trauma flights land. Flight cases pay double. |
| 53 | Academic | Trauma resus bay | Room door | $150,000 | Trauma patients arrive for airways. The trauma attending covers it. |
| 54 | Academic | Liver transplant OR | Room door | $170,000 | Liver transplants. A transplant attending and a fellow arrive. |
| 55 | Academic | Golf cart | Building | $180,000 | Zoom around the whole campus. |
| 56 | Academic | Heart/lung transplant OR | Room door | $190,000 | Heart transplants, with a fellow. A second cardiac attending joins. |
| 57 | Academic | ECMO | Equipment | $210,000 | Unlocks lung transplants in the heart/lung room. |
| 58 | Academic | Kidney transplant OR | Room door | $240,000 | Kidney transplants, with a resident. |
| 59 | Academic | Cath lab | Room door | $260,000 | Caths and ablations, with a CRNA. The cardiac team now has 4 rooms. |
| 60 | Academic | Academic L&D | Room door | $270,000 | A C-section room, with its own OB attending. |
| 61 | Academic | Labor epidurals | Equipment | $290,000 | Academic labor epidurals: steady pay. |
| 62 | Academic | Simulation center | Building | $310,000 | Every helper works faster. |
| 63 | Academic | Grand rounds | Building | $330,000 | Your fame brings more surgeons. |

## Second partner and blocks (2026-12-12)
- **Second surgery center partner** (Staff, bought back at the surgery center early in the hospital stage): two partners share the 4 rooms (1:2), induction/emergence, PACU post-op checks, blocks and breaks. Measured: removes PACU bed waits in the surgery center.
- **Blocks happen pre-op:** after clearance, an ortho patient rolls to the block room (if a bed is free); you or a partner place the block on the green pad, then the patient continues to the OR with block +30% pay and a shorter PACU stay. If nobody places it within ~7 s, the patient goes to the OR without one, so rooms never wait. The room tag shows "Nerve block". **Rescue blocks in PACU:** liked by the owner but skipped for now to keep things simple.
- **Attending priorities:** rooms (induction/emergence) → PACU post-op checks → **pre-op clearance of their own team's patients** → blocks. Partners and team attendings clear their own rooms' patients (and waiting surgeons' patients of their specialty); you, the pre-op NP, the clinic and the pre-op resident team clear anyone. Once a building has its pre-op team (NP, clinic, pre-op resident team) attendings leave pre-op to them. Idle attendings wait in the top-right corner of one of their own ORs (not the hallway, not in front of equipment). The board stays the player's job until the OR director / chief resident.
- **Surgery center expansion (Plastics + Hand) was built, measured and removed.** With two doctors, six short-case rooms earned the same as four (attending time is the limit) and PACU jammed; the owner also disliked the empty shell-space box. Saves that bought it drop it quietly.
- **Speed rule (owner):** no blanket speed-ups for staff (faster walking, quicker checks for everyone) — not realistic. Speed only comes from specific realistic upgrades (like ondansetron for PACU time or comfy clogs).
- **Still to build — optional hires (option B):** a spot in each Department office for extra hires that can be bought any time, never required or hinted; starts with a second partner for the hospital and academic center. A rotating PACU attending of the day was rejected.

## Trauma resus bay and Trauma OR (2026-12-12, built)
- **Resus bay:** two trauma stretchers ("Trauma 1", "Trauma 2"), each with a boom monitor and an airway cart beside the head; a crash cart, portable X-ray, O-neg cooler, rapid infuser and FAST ultrasound along the walls; a whiteboard showing each bay (ready / incoming / ground or flight in bay).
- **Intubate pad:** first moved to the head of each stretcher (owner's call: that's where you intubate, and it keeps people off the equipment); once the resus resident was added the resident stands at the head and the attending's 'present' pad sits just beside it.
- **Activation:** about 4 s before each arrival a red light over the bay door flashes, a soft two-tone page plays and "Trauma activation" floats up. EMS or the flight crew brings the patient; three team members (ED doc, nurse, trauma surgeon) walk in and stand on the side and foot of the bed, then walk out after the airway. They are scenery only and never block anyone.
- **Resus to OR:** after the airway, if the Trauma OR is empty, about 1 in 3 patients go straight there as an emergent case with a trauma surgeon (no board line, no pre-op; flight patients still pay double). Otherwise they go to the ICU. Nothing ever waits on this.
- **Every trauma patient goes through the resus bay first** once it is bought: the old helicopter-straight-to-the-OR shortcut only runs before the resus bay exists.
- **Trauma OR:** blood cooler and rapid infuser in the bottom-left corner, a cell saver on the right. The head of the bed stays clear. ("ALWAYS READY" label removed: extra text.)
- **Liver transplant room looks:** TEG/ROTEM machine with a tracing that draws itself during the case and a rapid infuser (bottom-left), a blood cooler (red cells, plasma, platelets) and a cell saver on the right. Veno-venous bypass skipped. **A blood bank / MTP or TEG upgrade was discussed and skipped** by the owner.
- **Heart/lung transplant room:** the organ cooler appears on the left only during the case (the donor organ has arrived). Otherwise the room keeps its bypass pump, TEE and ECMO. Owner wants specialty gear that tells you what the room is, never clutter.
- **Urology:** a surgeon console in the bottom-left once the robot is bought; for robotic cases only (not cysto) the surgeon walks to the console for the case and back to the table for closing.
- **Kidney transplant:** a Foley urine bag at the foot of the bed stays empty until about halfway through the case, then fills with urine; the surgeon says "It's making urine!".
- **Joints:** a tourniquet machine (bottom-left) showing 300 with a cuff line to the leg during the case.
- **Hospital doctors' lounge:** coffee machine and a box of donuts on a counter. **Pre-anes clinic:** a Mallampati chart on the wall and an exam table.
- **Cath lab control room:** the oversized cath lab is split by a glass wall (door gap at the bottom). Left: the procedure room with the table, C-arm, monitor bank, CRNA, a lead apron rack and a contrast injector. Right: the control room with two cath lab techs at a desk of monitors (tracings and an X-ray image during the case), a catheter/stent supply wall on the right wall and a wall screen above it showing a coronary angiogram where contrast fills the arteries during the case. No gameplay change. A separate EP lab was discussed as a possible step 2 idea.
- **Start position:** reopening the game puts you next to the OR board of the newest open building (academic center once merged), not back at the surgery center door. A fresh game still starts at the surgery center.
- **Academic L&D staffing (owner, 2026-12-12):** no CRNA in academic OB. The academic C-section room is staffed by an anesthesia resident, and a second resident places the labor epidurals (walks from a spot by the labor beds to the patient's bedside). The OB anesthesia attending (or you) must still stand on the epidural pad to be present for the placement, and is present for C-section induction and emergence. One attending, two residents (1:2). The community hospital's OB keeps its CRNA.
- **Academic layout and staffing (owner, 2026-12-12):** the Trauma OR and Kidney OR swapped places so the Trauma OR sits at the top of the hallway that leads straight down to the resus bay. A resident now works the resus bay and intubates at the head of the stretcher; the trauma attending (or you) stands on the 'present' pad just beside the head (trauma attending: Trauma OR resident + resus resident = 1:2). The cath lab is staffed by an anesthesia resident instead of a CRNA (cardiac attendings x2 cover heart, TAVR, cath residents and the heart/lung fellow, 1:2 each).
- **Education wing (owner, 2026-12-12):** the old Admin offices (below the ICU) became a slim sim lab (left: instructor desk, mannequin bed with residents running a code, a TEE simulator and a video laryngoscope trainer once Simulation center is bought) and a lecture hall (right: screen, podium, seats). The Teach pad now sits at the podium (owner: it looked odd to teach elsewhere; the walk is fine once you roam the campus). Seats fill with residents when a lecture is due and during the lecture boost; the screen shows GRAND ROUNDS once bought. Admin moves to the step 2 C-suite floor. A bigger ICU was discussed and left for step 2 (PICU/NICU or tower ICU), and extending the academic building down was rejected (more walking, helipad further).
- **Academic arrivals (owner, 2026-12-12):** outside the academic center's bottom door, a paved walkway splits to a helipad on the left (standard hospital marking: white H in a red cross, painted ring, windsock) and a covered ambulance bay on the right with a road. Flight patients: a trauma nurse and a respiratory therapist walk out to the helipad and wheel the patient to the resus bay. Ground patients: the ambulance backs in with lights flashing and two EMS medics wheel the patient up, walk back, and it drives off. The helicopter now approaches low from the bottom-left. The door to the outside is always open. The resus team has no ED doc (owner's trauma center: anesthesia and surgeons only): two trauma surgeons and a nurse.
- **Move my save (menu):** each web address keeps its own save, so the menu has 'Move my save': Copy my save makes a code (RTB1: + base64 JSON) and copies it; on the new address, paste it and tap Load (twice to confirm). This is how the owner carries the phase one game from GitHub Pages to the Netlify phase two build.
- **Noted for later (owner):** an anesthesia workroom (Pyxis, airway carts, tech supplies) is something the department probably needs; the ICU may feel too small. Neither is planned yet.
- **Spine room looks:** neuromonitoring cart with moving waveforms and a neuromonitoring tech during the case (bottom-left), a cell saver (right), and the patient face down on a prone pillow during the case.
- **Crani (neuro) room looks:** a navigation tower with its camera (bottom-left) and Mayfield pins around the head during the case.
- **Rejected by the owner:** trauma upgrades (video laryngoscope, MTP/rapid infuser pay bump, cell saver bonus, activation-level pay). Not for step 1 and not planned for step 2; only if the owner brings it up again.

## Step 2 plan (not built yet)
- **Working plan (2026-12-12):** the full phase two plan for the owner to review lives in a Claude doc, "Run the Board: phase two plan" (https://claude.ai/artifact/5CbMrDrNynRA97MfssfEFf): map and travel, children's hospital first, cancer tower, satellites, C-suite, finale, extras, upgrades 64 to 122 with rough prices, and open questions. Owner chose: save transfer code, children's hospital first, build in chunks on Netlify. Owner's markup (2026-12-12): Peds OR 1 and 2 staffed by residents, peds cath lab by an AA, MRI CRNA, spine resident, cardiac fellow; two peds attendings (1: OR 1+2 residents; 2: arrives with spine, covers spine + MRI CRNA); NICU bedside PDA ligation by a CRNA with the peds cardiac attending or you present on a pad; tower robotic gyn-onc and IR staffed by AAs; pain clinic gets a pain fellow and a resident once the pain physician is hired; Northside = GI x2 + plastics x2 (CRNAs and AAs); a third satellite, Eastside Eye Center (cataracts x2, retina), is in phase two; medical school affiliation is in phase two (replaces visiting professor). 63 upgrades, 64 to 126. Later ideas (not phase two): expanding into a full trauma center.
- **Children's hospital:** peds team (2 peds ORs, mask inductions), peds cardiac team (peds cardiac OR + peds cath lab), peds MRI sedation, NICU cases.
- **Cancer / outpatient tower:** robotic oncology, thoracic (VATS, 15 base), breast (mastectomy 5, lumpectomy 3), IR suite (~6), advanced endoscopy (ERCP 6, EUS 5), robotic hysterectomy (8), colectomy (6).
- **Satellite campuses:** two small surgery centers across town by road, each run by a partner.
- **C-suite / admin floor:** executive offices for meetings; contracts and prestige upgrades.
- **The grand finale, at the very end of the game:** Endowed chair (+50%), Department named after you (+50%), Hospital named after you, Run the Board legend (everything ×2, confetti, trophy in the lounge).
- Target ~130 upgrades total (the owner is open to more). Same pattern in every new area: hands-on first, a doctor or team automates it mid-area.
- Other ideas discussed: per-specialty pairs of rooms for subspecialty attendings.

## Children's hospital (phase two, chunk 1, built 2026-12-12)
- **Where:** a fourth building (id `k`) to the right of the academic center (x offset KX=860, same top as the academic center), reached by a skybridge from the academic lobby's east wall (gate upgrade `kids`, pad at the academic lobby's east door). Surgeons arrive from the right side. The camera and movement bounds widen once it opens.
- **Layout:** lobby (board, pre-op bays with parents, welcome desk, Department office, balloons); row 1: Peds OR 1 (ENT), Peds OR 2 (general/urology), Peds dental, Peds spine; row 2: MRI suite, Peds heart, Peds cath, anesthesia workroom; lower floor: PACU (4, then 8 beds), PICU (8 beds), NICU (8 incubators), family playroom.
- **Staffing:** Peds attending 1 (bought) covers the OR 1 and OR 2 residents; Peds attending 2 arrives with the spine OR and covers spine (resident, a fellow after the fellowship), MRI (CRNA) and dental (CRNA); the peds cardiac attending arrives with the heart room and covers the fellow, the cath AA and the NICU CRNA. You cover rooms until their attending exists.
- **Jobs and effects:** mask inductions in every peds room; kids are small; parents sit with them in pre-op and PACU and walk them in with parent-present induction (quicker inductions); child life specialist halves surgeon mood loss in the building and opens the playroom; caudal blocks are placed by the resident after induction for hernias, circumcisions and orchiopexies (+30% pay, shorter PACU); scoliosis and heart cases recover in the PICU on their own; NICU bedside PDA ligation now and then: the float CRNA (arrives with the NICU, based in the anesthesia workroom where it speeds children's turnovers a little) walks to the incubator and the peds cardiac attending or you stand on the PDA pad (13 base + 4 time); the workroom brings an anesthesia tech for quicker turnovers; the fellowship makes children's cases 10% faster.
- **Open issue (owner, 2026-12-12):** with the children's hospital to the right, walking back to the academic lecture hall to teach is a trek. Ideas to choose from later: a teaching spot in each building (peds conference room), the request going to the nearest spot, or an upgrade (program director / education chief) who gives some lectures. No change yet. **Owner's direction:** lectures should eventually be given by other faculty too (program director, cardiac, trauma and other attendings), so the lecture hall is seen in use with someone at the podium and residents in the seats, not only when you teach.
- **Pacing:** measured from 63 owned with the bot: the first prices (400K to 1.28M) took 4 to 7 minutes each, so prices were lowered to 290K to 600K for about 3 1/2 minutes each (about an hour for the building).

## C-suite floor (phase two, chunk 2, built 2026-12-13)
- **Getting there:** upgrade `csuite` (Executive elevator) puts elevator doors and an "Up" pad in the top-left of the academic lobby. Standing still on it for 0.7 s flashes white and moves you to the top floor (a separate area at CSX=1900, CSY=2400 with sky outside, no doors to the campus); the "Down" pad brings you back. The hint arrow routes through the elevator when its target is on the other floor. Meetings stay in the lobby (owner).
- **Floor (high-end redesign, owner's request):** marble floor with veins, a city skyline in windows along the top wall, curved frosted-glass offices. Reception with a curved desk, receptionist and a lit RUN THE BOARD ANESTHESIA logo beside the elevator; a round glass boardroom in the middle (round table, seven executives, 'Q4 strategy' screen); your corner office (rug, big desk with CHAIR nameplate, leather chair, bookshelf, diplomas that fill in, trophy); the Revenue cycle billing pod (six billers with dual monitors and a live dashboard showing your real revenue per minute and cases done); an executive lounge (espresso bar, art, leather couch, plant); glass offices for Quality & contracts (MIPS chart) and Recruiting (recruiter and a candidate, optional-hire pads).
- **Upgrades 82-86:** Executive elevator, In-house billing team (+5% per case), Recruiting office (optional hires appear), Quality bonus MIPS (+5%), Hospital stipend (8% of recent income, paid continuously). Prices 620K-720K, measured about 200-227 game-seconds each.
- **Optional hires (recruiting office, never hinted, not counted in the star total):** Second hospital partner (`p2b`, the hospital team's second attending) and Academic partner (`acadp`, a helper attending who only does academic PACU post-op checks).
- Star total is now 86; `nOwned()` counts only the main upgrade list.

## Cancer and outpatient tower + academic workroom annex (phase two, chunk 3, built 2026-12-13)
- **Where:** building `t` right of the community hospital (x KX=860, y 1200-2362), skybridge from the hospital lobby's east door (gate upgrade `tower`). Surgeons enter on the right; a patient entrance with a small healing garden (flowers, bench) outside it.
- **Look (owner: like the University of Miami cancer center):** soft lavender lobby floor and sign with a pink ribbon, plants, and a grand piano with a pianist; floating music notes; with sound on, a soft piano melody plays while you're in the tower lobby.
- **Rooms:** row 1 Breast OR (CRNA), Robotic gyn-onc (AA), Robotic colorectal (AA), Thoracic OR (CRNA, one-lung ventilation screen: one lung collapses during the case); row 2 IR suite (AA, C-arm, lead rack), Advanced endoscopy (CRNA, ERCP fluoroscopy), EP lab (CRNA, C-arm, 3D mapping screen), tower anesthesia workroom; lower floor PACU (4, then 8) and the pain clinic. Robotic rooms dock the robot and send the surgeon to the console (generalized from urology via `robotic:true`).
- **People:** Oncology partner 1 (OR floor) and 2 (procedure floor), each 1:4; tower pre-op NP; tower OR director. Pain clinic is run by its team from the start (owner): pain physician supervising a pain fellow and a resident; steady income every few seconds (epidural steroid injections, plus RF ablations after the `rfa` upgrade). No player pad there.
- **Jobs:** PEC/ESP block for mastectomies in pre-op: after clearance the patient waits in the bay with a green PEC pad below it (oncology partner 1 or you, 8 s window, else straight to the OR). ERAS shortens PACU stays for colorectal and gyn-onc by 30%.
- **Academic workroom annex (owner):** in the gap between the academic center and the children's hospital beside the Spine/Neuro/Heart/TAVR row, door from the academic east hallway; Pyxis, fridge, supply rack, counter, carts, and an academic anesthesia tech. TAVR kept.
- **Faculty lectures (owner):** when you aren't lecturing, faculty lecture in the lecture hall about half of every two minutes (program director, cardiac, trauma, neuro, OB, peds, transplant topics); residents fill the seats; visual only, your own lectures still give the boost.
- **Upgrades 87-104** (tower, tgyn, onc1, pec, tpreop, tcolo, eras, tthor, tordir, tpacu8, tir, tendo, onc2, tep, pain, rfa, twork, awork); measured 150-230 game-seconds each, later ones raised about 10%. Star total 104.

## Where we are and what's next (updated 2026-12-13)
- **Live:** https://run-the-board.netlify.app (the owner plays here; save moved with Move my save). GitHub `CD-sandman/run-the-board` main is the backup and also serves GitHub Pages; push code there after every Netlify deploy.
- **Built:** phase one (63 upgrades), phase two chunk 1 (children's hospital, 64-81), chunk 2 (C-suite floor, 82-86) and chunk 3 (cancer tower and academic workroom annex, 87-104). Total 104.
- **Children's hospital polish after the first playtest:** clearer and smaller mask-induction icon; family entrance on the right side (sign, path, parked car); the child life specialist is a labeled helper who walks between pre-op and a lively family playroom (TV, fish tank, couch with parents, kids on beanbags, play kitchen); workroom has its right wall and is full (Pyxis, med fridge, supply rack, counter with sink, airway cart, difficult-airway cart, VL, fiberoptic tower); kids walk out of PACU small with a parent; the NICU CRNA is a float CRNA based in the workroom (turnovers there +15% while idle) who walks to the NICU for PDA ligations; balloons tied to the welcome desk; a cerebral oximetry (NIRS) monitor in the peds heart room (left/right numbers, sensor cable to the forehead during the case; ECMO deliberately left out: rescue only, not routine); peds cath ceiling monitors kept inside the room.
- **Buttons:** HUD and menu buttons act on pointerup (iPhone taps were sometimes lost); the browser's late click is swallowed for 0.7 s so it cannot hit what just appeared (e.g. Start over → Yes). Same-button repeats within 0.25 s are ignored.
- **Next (owner's plan doc):** satellites (Northside, Lakeside, Eastside Eye), academic extras (residency expansion, medical school affiliation, sim center expansion), late C-suite contracts and the finale. Numbers shift by one because the workroom annex was added. Plan doc: https://claude.ai/artifact/5CbMrDrNynRA97MfssfEFf
- **Open items to decide with the owner:** lectures (faculty giving lectures, a conference room per building or nearest spot); optional workrooms for the surgery center and community hospital; tidying the gray wall end caps in outside doorways; whether buttons still sometimes ignore taps on the owner's iPhone (not reproduced).
- **How to deploy to Netlify from a cloud session:** call the Netlify MCP `deploy-site` for site id `da927cc4-e389-4f72-a9a7-9e33844112cf`; run the npx command it returns from a folder holding only `index.html` and `netlify.toml`, with `NODE_USE_ENV_PROXY=1` (the environment allows api.netlify.com and netlify-mcp.netlify.app).
- **Tests (in `tools/`, run with node; Playwright and Chromium are preinstalled in cloud sessions):** `full9.js SPEED GAMESEC` plays phase one from scratch with the bot (stops at 63); `fullk.js 16 14000` starts at 63 owned and plays the children's hospital to 81, printing unlock times (aim for about 200 game-seconds each); `kids.js N '{"name":[x,y]}'` takes screenshots at world positions with N upgrades owned; `tor.js` checks resus-to-Trauma-OR flow; `xfer.js` checks Move my save; `taptest2.js` checks button taps; `resus.js`, `out2.js` screenshot the resus bay and the helipad/ambulance area. World positions: surgery center y 0, hospital y 1200, academic y 2400 (x 0-720); children's hospital x 860-1580 at y 2400-3772.

## Testing approach
A headless-browser auto-player follows the hint arrow and plays the whole game at high speed. Each change is checked for: zero console errors, no helper frozen or rescued, rooms rarely idle, sensible pacing (first upgrade ~45 s, early upgrades about a minute apart, late ones a few minutes; step 1 total ~2½ hours), plus phone-size screenshots. Prices were set from measured income at each stage.

## Publishing
- GitHub: `CD-sandman/run-the-board` (main branch), served by GitHub Pages at https://cd-sandman.github.io/run-the-board/.
- **Netlify is the main home from 2026-12-12** (the owner moved their save there with Move my save). Every update is deployed to Netlify first and checked live; the code is still pushed to GitHub main as the backup, which also keeps GitHub Pages in sync, but the owner plays on Netlify.
- **Step 2 is built on Netlify** at https://run-the-board.netlify.app (project `run-the-board`, already created with one test deploy). Deploy with the Netlify MCP deploy-site command from a folder holding only `index.html` and `netlify.toml` (run with `NODE_USE_ENV_PROXY=1` in cloud sessions). `netlify.toml` sends `Cache-Control: no-cache`.
- GitHub Pages caches about 10 minutes, so updates can take that long to show.
- Saves are per browser (localStorage key `rtb_save_v3`), so each player keeps their own game.

## Polish pass and fixes after the tower (Dec 2026)
- Free visual polish, no paid remodels (a remodel only makes sense if it adds a real room). Done: surgery center lounge, billing, block room; pain clinic (check-in, chairs, fluoro tower, spine poster, lead rack, recovery recliners); IV poles at every PACU/ICU bed, ventilators in ICU/PICU, PACU nurse desks and crash carts; a surgery-status screen in the surgery center, community and academic OR lobbies with a small family waiting nook (3 chairs) under it at the front of the building, never next to the OR doors. Tower piano sits in the top-right corner next to the OR board.
- Tower to children's hospital connector (sky5), free and opened with the tower.
- EP lab replaced by Radiation oncology (same id tep, same price): kids from the children's hospital get daily radiation sedation with a CRNA; linac + camera monitor, no OR lights (MRI lost its OR lights too). IR cases: port, microwave ablation, Y-90.
- Thoracic now has Esophagectomy (about 1 in 4 cases), which recovers in the academic ICU when a bed is free. Tower has no ICU on purpose.
- Pre-op: only one early patient at a time; an early patient steps out if a ready room needs the bay; "OR waiting" tag; PEC block hint and room label.
- Send hint wins when a building's rooms sit empty for 8 s with no OR director.
- Reopening runs ~90 s of game in the background so rooms aren't empty; button taps have a touchend backup.

## Lumière Plastic Surgery & Spa (phase two, chunk 4, upgrades 105–121)
- Satellite campus across town at LX=3000 (same frame as the tower). Reached by a shuttle from the surgery center street stop [740,-92]; Lumière stop [LX+755,236]. Standing on a stop opens the town map (zooms out; pins: Main campus, Lumière, Eye center "coming soon"); the van drives the route, then you arrive. Game pauses while the map is open.
- Rooms: Breast OR (CRNA), Face OR (AA, facelift/rhinoplasty), Body contouring (CRNA, tummy tuck/mommy makeover), Liposuction (AA), Breast OR 2 (CRNA), Procedure room (CRNA, eyelid lifts under MAC). No residents.
- Teams: Lumière partner 1 directs the OR floor (1:4), partner 2 the second floor. You direct until they're hired.
- Jobs: PECS blocks (breast) and TAP blocks (tummy tucks) in pre-op. PONV protocol shortens Lumière PACU stay. Overnight recovery suite: body contouring cases stay there (hotel beds) and leave on their own.
- Med spa runs itself (Botox, filler, laser facial; IV hydration lounge later): side income like the pain clinic. Concierge: Lumière cases pay 15% more (cash-pay cosmetic).
- Look: white and gold lobby, concierge desk, palms in gold planters, orchid table, sconces; valet drive with palms and the parked van.
- Prices 1.40M → 2.42M; the bot takes about 200 game-seconds per upgrade.
- Hints: tasks on the other side of town get a big penalty, blocks a partner covers there aren't hinted, teaching only calls you on the main campus. "Take the shuttle: …" when the target is across town.
- Next: Eye center (cataracts ×2 + retina), maybe ortho later. Then academic extras, late C-suite contracts and the finale.

## Lumière welcome pavilion (owner upgrades 122–127)
- A pilot of "running the whole center" without new systems: at Lumière you're also a partner-owner. Each non-anesthesia piece is a normal upgrade with a real effect.
- Pavilion at PX=LX+920, PY=150 (700×620), east of the valet drive. Grand lobby (glass front, chandelier, curved concierge desk, lounges); along the back: café, two consultation suites, two VIP suites. A garden walk joins it to Lumière's door.
- Welcome pavilion 2.50M: Lumière cases +10%. Valet service 2.58M: valet loop with fountain; patients roll from pre-op to the OR twice as fast. Café 2.66M: Lumière surgeons' mood drains 60% slower. Consultation suites 2.75M: surgeons book one more case per visit. Garden walk 2.84M: overnight and VIP patients leave a 5-star review (small bonus). VIP suites 2.94M: facelift/rhinoplasty recover in a private suite (pool lvip, 2 beds) and pay 40% more; they leave through the valet loop.
- About 230 game-seconds per upgrade in the bot run.

- Reordered (user's ask): the pavilion upgrades are spread through the Lumière list, 23 upgrades from 1.40M to 2.94M (about 3.4% steps): Lumière, Face OR, Welcome pavilion, partner 1, blocks, Valet, pre-op nurse, Body contouring, Café, PONV, Lipo, Consult suites, PACU nurses, Overnight suite, Garden walk, OR director, Breast OR 2, Procedure room, partner 2, VIP suites, Med spa, Concierge, IV hydration. About 215 game-seconds each in the bot run.
- Pavilion extras: harpist with harp music in the pavilion lobby, water wall behind the concierge, skincare boutique (replaced the right lounge). ORs: Face OR table turned 180° (head at the foot end, long circuit), breast patient sits up for a symmetry check mid-case, lipo tumescent pump and suction canisters that fill during the case. No OR music speakers (every surgeon plays music, not just plastics).
- Reopening the game puts you back where you were standing (S.pos, saved with the game), as long as that place is open.
- Garden walk reworked: no pergola (read as a wedding arch); hedges and lantern posts along the path, a bigger pond with a stone edge, lily pads, reeds and a duck family, benches facing the pond, shade trees, flower beds.

## Clearview Eye Institute (phase two, chunk 5, upgrades 128–144) — live
- Second satellite at EX=5000, same frame as Lumière/tower; the shuttle's third stop (VAN_E [EX+755,236]); the town map's eye pin becomes "Clearview · Eye Institute" once bought. The purchase pad is on the main street next to the shuttle stop [860,-92].
- Rooms (8): Cataract 1–3 (CRNA, topical/MAC, phaco machine), Retina 1–2 (AA, vitrectomy console), Cornea (CRNA, eye-bank cooler, occasional open globe: "no sux"), Pediatric eye (CRNA, strabismus/EUA, small kids with a parent), Orbit & lids (AA).
- Teams: Eye partner 1 (first floor), Eye partner 2 (second floor). Pre-op nurse, OR director. PACU uses teal recliners.
- Hands-on job: retrobulbar (retina) and peribulbar (cornea) blocks in pre-op after "Retrobulbar and peribulbar blocks"; cataracts stay topical.
- Owner touches: Family drivers' lounge (Clearview PACU stay ×0.7, "PATIENT READY" board), Optical shop (runs itself, side income), Femtosecond laser (cataracts +30%).
- Prices 3.00M → 4.12M (2% steps); about 220 game-seconds each in the bot run.
- Name is a placeholder the user can change. Next after this: fetal surgery center (later), then academic extras, late C-suite contracts and the finale.

### Clearview redesign (user: "we're losing our creativity")
- Clearview is now shaped like an eye: a white stone almond plaza (the sclera) around the building, a round glass-domed atrium (the iris, with a dark pupil medallion) holding the OR board and the surgeon line.
- Upper lid: Cataract 1–3 (the cataract flow suite, next to the drops lounge) and Retina 1; lower lid: Pediatric eye, Cornea, Orbit & lids, Retina 2. Retina rooms form a dim blue "retina wing". Pediatric eye has an animal mural and a toy chest; Cornea has an eye-bank fridge station.
- West tip: entrance, shuttle stop (VAN_E at [EX-60,480]), welcome lobby, and the drops & pre-op lounge (recliners, patients with eye patches, a drops nurse). East tip: the recovery lounge (8 recliners in an arc facing the window, juice and cookies), side door to the curbside pickup lane with the drivers' canopy, and a small optical boutique by the curb.
- Rooms use bay placement; BLD.e overrides board, queue, pre-op, clear pad, PACU pad, exit, office pads (BLD.e.off) and a 'west' surgeon spawn. Saves from the old layout put you in the welcome lobby (S.posV).
- Rule going forward: every new area gets its own shape and character; don't reuse the tower frame.
- Clearview fixes: OR board moved onto the welcome lobby's north wall (boards are solid; never put one in a walkway), surgeon line below it; top-row eye rooms have the induction pad just inside the door (anesthesia at the foot, surgeon at the head) and their names outside the door; meeting pad in the atrium (BLD.meet).
- Clearview Phase 1 bay: 3 curtained stretchers (BEDS.e 8–10) in the recovery lounge for general anesthesia (pediatric eye, orbit & lids, open globe, retinal detachment); everyone else uses the Phase 2 recliners. Kids have a parent at the bedside. One post-op pad covers both.

## Fetal and Neonatal Surgery Center (upgrades 145–157)
- A boxy, practical wing below the children's hospital (FY=3800), reached over a short glass bridge from the children's center hall (sky6). Built "ergonomics first": standard front desk with the board on the north wall; Clear, Meeting and Send in one row (y FY+120); induction pads a step inside each OR door; mom's epidural pad at her head in pre-op; no walls between desk and pre-op.
- Rooms: double-wide Fetal OR (fellow; EXIT procedure, open spina bifida repair, EXIT-to-ECMO with fecmo) with mom and baby anesthesia stations, ultrasound with FHR, baby warmer, ECMO pump; neonatal resuscitation room next door with a pass-through window and the NICU team; Fetoscopy suite (CRNA: twin-to-twin laser, FETO); maternal recovery (pool f, 2→4 beds, fetal monitoring); fetal imaging (MRI + ultrasound, runs itself); fetal care conference room; family suite in the lobby.
- Baby airway: midway through any EXIT case a pink "Baby airway" pad lights up by the warmer for ~11 s; standing on it pays a bonus ("Baby airway secured"); otherwise "Fetal team secured the airway", no penalty. EXIT-to-ECMO: "Going on ECMO before we clamp", baby to the NICU on ECMO.
- Effects: maternal epidural block bonus; resus room +20% fetal pay; conference +15%; family suite halves surgeon mood drain; EXIT sim drills make fetal cases 10% faster. Fetal anesthesia attending (team fa) takes over the rooms; fetal center coordinator runs the board.
- Prices 4.25M → 5.73M; about 195 game-seconds each in the bot run.
- Coverage rule (user, CMS): a teaching anesthesiologist covers up to 2 resident/fellow cases; mixing in CRNA/AA cases puts the whole set under medical direction, each case counting 1 of up to 4 (mdNeeded). The old 'a trainee counts as 2' weighting is gone.

## Rooftop deal pavilion (upgrades 158–162)
- Chosen over reusing the C-suite's round boardroom, so the late contracts get a place of their own. The roof sits just north of the C-suite floor in the same sky. A stairwell runs from a door in the C-suite's top wall (locked until "Rooftop deal pavilion" is bought; its price button sits right below that door).
- The roof has a parapet, a wooden deck around a glass deal pavilion (solid glass walls with doors facing the stairs and the helipad), a helipad with blinking lights, a windsock, a terrace corner with loungers and an umbrella, two air-conditioning units and planters. Price buttons sit in a row left of the stairs.
- Contracts (each needs signing in person): when you buy one, a corporate helicopter lands and the other side walks in and sits at the far end of the table. You stand on the gold Sign pad at the head of the table for about a second. You get a signing bonus of 10% of the price, the effect starts, a framed copy hangs on the pavilion wall, and the visitor flies off. A contract you bought but haven't signed survives a reload, with the visitor already seated. The hint system points at the Sign pad.
  - Payer renegotiation (Payer VP): every case pays 8% more.
  - Exclusive anesthesia contract (Hospital CEO): surgeons line up 40% faster in every building. (It first added one more surgeon to every queue. That pushed an internal count past a 4-step table and stopped all arrivals. Raising the queue cap would put a 6th surgeon on the pre-op bays.)
  - Malpractice discount (Insurer): a steady payment of about 6% of recent income.
  - Quality dashboard (Quality chief): surgeons get grumpy 25% slower. The live screen in the pavilion turns on.
- Effects use `signed(id)`, not `has(id)`. Test: tools/fullr.js (157→162, the bot signs all four).
- Still to come (as of 2026-12-14): academic extras, then the finale.
- On the roof you wear a charcoal suit, white shirt, red tie and your own hair, with a little sparkle as you change. You change at the top of the stairs and back into scrubs on the way down. The C-suite stays in scrubs: that's everyday department business.

## Critical Care Tower (upgrades 163–178)
- Left of the academic center (x about -1320 to 0). Resized after the first look: pods have a radius of 190 with 12 beds (Burn 8), the hub has a radius of 140, and spokes are only short connectors. A skybridge runs from the west end of the academic middle hallway (the one between the OR rows) into a round hub. The hub holds the elevators, a family lounge, the airway pager desk and the tele-ICU screens.
- Five round pods, each a ring of glass rooms (12 beds, Burn 8) around a nurses' station:
  - Cardiac ICU at the top.
  - Surgical ICU at the bottom.
  - Burn ICU to the west, behind an airlock.
  - Neuro ICU and Trauma ICU off the bridge corridor.
- Ring walls are chains of small solid blocks (`CIRCW`). Locked doors are blocks that carry a lock ID. Areas and portals let patients and the test bot find their way.
- Big cases recover in the matching pod once the tower opens (`icuPool(spec)`): heart to Cardiac, neuro and spine to Neuro, trauma to Trauma, the rest to Surgical. If the preferred pod is full, the patient goes to any open pod. Patients stay 24 s, then leave by the hub elevators. The old academic ICU closes, and its patients are discharged when the tower opens.
- Every occupied pod bed pays 0.4% of recent income per second; Tele-ICU nights raise that by 25%. A total floats over the hub every 12 s. Direct admissions arrive by the hub elevators every 20–30 s per pod (twice as often with the Critical care director).
- Bedside procedures pop up as colored pads just inside the room fronts, at most 2 per pod. They wait and vanish quietly if the patient leaves. Each pod has its own procedures, for example ECMO cannulation in the Cardiac ICU or a tub-room dressing change in the Burn ICU. Each pod's hired team does them after 6 s. The Family lounge makes them pay 20% more.
- Rounds: until a pod's team is hired, a blue Rounds pad lights up at its nurses' station every 45–65 s. Stand on it for 1.5 s. It pays a bonus that grows with occupied beds; the patient closest to leaving goes now, and the others move 4 s closer. Per-pod teams (Cardiac, Surgical, Neuro, Trauma and Burn ICU team; Burn brings a burn surgeon) replace the old generic fellow upgrades. Old saves are converted: ictfel becomes tict, and ifel becomes all five teams. A team is an intensivist, a fellow, a resident, a nurse, a pharmacist and a computer on wheels. It walks the ring stopping 4 s at each room, rounds every 50–65 s and does that pod's procedures. Tower upgrades are 163–181.
- Airway pager: every 45–90 s a red pad appears in a campus PACU. It waits for you; stand on it for a bonus. The Airway team answers it for you after 9 s.
- Call rooms replace the old ICU: four sleep pods (one paged now and then), lockers, a coffee corner and a couch with a TV. Trauma and C-section inductions in the academic center go 40% faster.
- Test: tools/fulli.js (162→181, about 170 game-seconds per upgrade, 0 rescues).

## Women's Health Center (upgrades 182–201)
- Below the academic center (WX=-300, WY=4320, 1060×1010; moved down 20 so the east hallway and skybridge line up exactly with the fetal corridor at y 4332–4405), south of the helipad and ambulance bay. A covered walkway runs from the academic back door (x 305–375) down to the lobby. The east wall has a skybridge over the ambulance road into the fetal center's maternal recovery.
- Shape: a cloister around a healing garden (fountain, stone path ring, flower beds, benches, trees). Lobby and blood bank on top; fertility wing west (embryology lab, recliner recovery); high-risk OB wing east (birthing suites with tubs and nitrous, OB procedure room); a corridor; then the OR row with doors on top: Egg retrieval, Embryo transfer (no anesthesia), Gyn OR 1, Gyn OR 2, C-section, Accreta OR.
- BLD key `w`, spawn `walkS` (surgeons walk down the walkway), team `wa` (Women's anesthesia attending), PACU beds `w` (4, then 8). New specialties: `wgyn`, `ivf` (15-minute egg retrievals: the rapid-fire room) and `accreta` (big case, recovers in the Surgical ICU).
- L&D moves here: buying Birthing suites & L&D opens `wcsec` and the `labor_w` epidural beds. The academic C-section room (`closeBy:'wbirth'`) closes once it's idle, and the `labor_a` spots go away once they're empty. The old L&D shows "renovation coming" until Trauma resus expansion turns it into resus bays 3–4 (two more `resus` spots).
- Blood bank & tube system: pneumatic tubes are drawn from the bank up the walkway toward the academic center and down to the accreta OR, with capsules moving. Trauma, liver and accreta cases run 15% faster.
- Other effects:
  - Embryology lab: egg retrievals pay 30% more.
  - Cell saver & IR balloons: accreta pays 25% more and runs 10% faster.
  - Skybridge: fetal and accreta cases pay 10% more. It runs hallway to hallway: from the fetal center's main corridor (between the Fetal OR and maternal recovery) to a short east hallway in the women's lobby (`w_east`). The blood bank sits below that hallway. It first came out of maternal recovery, and the owner pointed out that bridges must connect hallways.
  - Lactation room: women's recovery is 30% shorter. It's a private walled room (`w_lact`) at the lobby's south-east corner with a PRIVATE sign. The pharmacy is a walled shop (`w_pharm`) off the lobby with a storefront sign. The owner pointed out that neither belongs in the open lobby. The blood bank's door now opens from the east hallway.
  - Family seating in the garden: women's center surgeons get grumpy half as fast.
  - Steady income: transfer rooms and the pharmacy.
  - Call rooms speed up C-sections here as well as trauma.
- OB procedure room: cerclage and version pads that wait for you. Hemorrhage page: a pink PPH pad in birthing or recovery. The attending handles both automatically.
- Test: tools/fullw.js (181→201, about 140 game-seconds per upgrade, 0 rescues).

## Realistic dollars rebalance (Dec 14, 2026)
- The owner pointed out that late-game pay had become absurd: an intubation paid about $7,000. The cause was a hidden 2%-per-owned-upgrade growth in the billing unit (22 × 1.02^n, about 50 times by 200 upgrades).
- Now one unit is $22 (about the Medicare anesthesia conversion factor), raised only by payer, billing team, MIPS and payer renegotiation, to about $33 at most. Every upgrade price is divided by 1.02^(its index) and rounded to two significant figures (`cost0` keeps the original). Optional hires use the recruiting office's index.
- Pacing is unchanged: the fetal center runs about 200 game-seconds per upgrade, the women's center about 140. Late buildings cost about $250–300K. An ICU intubation pays about $130; big cases pay a few thousand.
- Saves without `econ:2` are converted on load: money and earnings are divided by 1.02^(upgrades owned), and part-payments keep the same fraction of the new price.
- Burn ICU airlock (added after playtest): a sealed sliding door at the Burn ICU end of the spoke (`ALK_DOOR`, solid while closed). Stand on the orange "Gown up" pad for half a second: a puff of air, "Gowned up", and the door slides open for about 2.5 s. It also opens for anyone passing through, and when you walk toward it from inside the Burn ICU.
- Hub layout: the elevators sit in the north-east corner, labeled, so the Cardiac ICU doorway is clear. Admissions arrive and discharges leave there. The tele-ICU screens are north-west. The hub's two price-button spots moved down a little.
- Patient flow (fixed after the owner asked): patients never pass through the healing garden. A west hallway (`w_hallW`) runs from the lobby to the OR corridor along the fertility wing, and recovery and the embryology lab open onto it. The garden connects to the lobby, the west hallway and the OB wing for visitors and staff. Its opening to the OR corridor is walkable for the player but has no portal, so routing never uses it.
- Smaller courtyard (owner asked; Dec 14, 2026): the building is now WX=-138, 898 wide, which hands a 162-wide strip on the west back to the land kept for the future trauma center.
  - The healing courtyard is 350×238. Under it, opening onto the courtyard, sit the embryo transfer rooms (door to the OR corridor), the lactation room and the pharmacy.
  - The OR row is Egg retrieval, Gyn 1, Gyn 2, C-section, Accreta (the last four didn't move).
  - The lobby's OR board is narrower (160) and set left, leaving a clear walkway into the east hallway, blood bank and skybridge. When it touched the wall, the bot could not reach the blood bank button.
- Main entrance (owner asked): a front door at the lobby's top-left (x X+100..170) opens onto a plaza (`w_front`) with a canopy, a sign, planters and a drop-off lane. Discharged women's center patients leave this way ([WX+135, WY-100]). Surgeons still arrive down the staff walkway from the academic center.

## Women's Hospital, rebuilt (Dec 14, 2026; replaces the cloister layout above)
- Owner's reasoning: width is scarce, north-south length is cheap. Trauma belongs below the academic center, by the helipad, ambulance bay, resus bays and Trauma OR. The women's hospital belongs in a "Women & Infants" column: Children's (NICU) → Fetal & Neonatal → Women's.
- Placement: WX=KX (860), WY=FY+FH (4660), 720 wide, 2624 tall, flush under the fetal center. Joined directly, hallway to hallway: a short connector (`f_link`) runs down the fetal center's east edge from its main corridor (the fetal conference room shrank to 139 wide) into the women's staff street.
- Layout, top to bottom:
  - Staff street.
  - Full-width lobby. `BLD.w.y0` = WY+85, so the standard board, pre-op, desk and queue positions land in the lobby. The pharmacy and family room are walled rooms in the lobby's bottom right.
  - West clinical stack, on 56-wide halls that all branch off a north-south main corridor (`w_spine`):
    - Egg retrieval, Gyn 1, Gyn 2
    - an 8-bay recovery
    - C-sections 1–3
    - Accreta OR (double) and the OB anesthesia workroom
    - Labor rooms 1–5 and 6–10 around an L&D hall with a nurses' station
    - Birthing suites (tubs, N₂O) and the OB procedure room
    - Lactation & postpartum and OB triage
    - L&D arrivals
  - East column: the fertility clinic (embryology lab, transfer rooms, fertility waiting) and a long open-air green atrium. It sits behind the corridor's glass wall, with doors only at waiting areas.
- Entrances: main (west, off the road, with a car at the curb), L&D 24/7 (west, south end, into arrivals then triage), fertility (east, with parking), the fetal connector, and surgeons arriving at the main entrance (spawn `wfront`).
- Central blood bank (`bb_bank`): a small building below the academic center, by the helipad, entered from the heli area. Tubes run up to the academic center and down the road side into the women's hospital by the accreta OR. It is the campus's only blood bank, and the future trauma center will sit around it.
- New upgrades: C-section room 2, Labor rooms 6–10, C-section room 3 (204 total). "Skybridge to the fetal center" became the "Maternal-fetal medicine team", with the same effect. Labor spots are `labor_w` (5, with Labor & delivery) and `labor_w2` (5). Their epidural pads sit just inside each room's door (`spotPad`). The labor resident moves into the women's L&D (`epiHome()`) once it opens.
- Accreta moms now recover in the women's recovery, not the Surgical ICU, which is across campus.
- Engine fix: `goTo` deadlines now scale with route length (1.5× walk time + 4 s, at least the given timeout). Long walks in tall buildings no longer trigger rescue teleports. All suites show 0 rescues.
- Tests: tools/fullw.js (181→204, about 138 game-seconds per upgrade, 0 rescues).
- Clean pass (owner approved from screenshots): the lobby is a plain rectangle that opens fully onto the OR hallway and main corridor. The pharmacy and family lounge moved from the lobby into the east column, which is now a tidy stack of same-width rooms with doors on the corridor: embryology, transfer, fertility waiting, pharmacy, family lounge (it opens onto the atrium). The atrium starts below them. No wall stubs.
- Staff street removed (owner asked): the fetal connector opens straight into the women's lobby's top-right corner. The lobby is one tall room (y WY+12..363) with BLD.w.y0=WY, so the board sits on the top wall like the other hospitals.
- Full-width hallway under the lobby (owner asked): the patient hall (w_h1) spans the whole width, the lobby's bottom edge is fully open onto it, and the east column rooms start level with the OR row (embryology at Y+443). The main corridor starts below that hall.

## Women's Hospital, third layout (Dec 15, 2026; live, owner approved from screenshots)
- The owner was unhappy with the custom layouts: corners sticking out, gappy walls, tight 56-wide halls and dead ends. It's rebuilt on the proven hospital template (the same as the children's hospital):
  - The standard lobby (BLD.w.y0=WY). The fetal connector enters at the top right.
  - `orRow` rows: Gyn 1, Gyn 2, Egg retrieval and the OB anesthesia workroom (4th slot); then C-sections 1–3 and Accreta. They use full-width 73 corridors and the standard east side hall.
  - Then one 100-wide central hallway (`w_hallS`) runs to an L&D entrance in the bottom wall, with a drive to the road.
  - Left column (263 wide): recovery, lactation & postpartum, pharmacy, labor rooms 6–10, birthing suites, OB triage.
  - Right column (309 wide): embryology, transfer, fertility waiting, family lounge, labor rooms 1–5, OB procedure, L&D arrivals.
  - Every room is full column width with one door on the hallway, and the walls line up.
- The healing garden is outside along the east wall: lawn, path, fountain, trees, benches, café (with Green atrium seating) and fertility parking. Fertility waiting and the family lounge have doors onto it.
- Lesson: for new on-campus hospitals, start from the standard template (lobby, orRow, corridors, side hall, central hall) and only add a unique look in details and the outside, not by inventing new interior structures.
- Tests: tools/fullw.js (181→204, 0 rescues).

## Blood Bank & Transfusion Center, hybrid accreta OR
- Blood bank (`wbank`) sits below the academic center. Its central hallway (x 305..375) lines up with the link and the academic center's central hall, and runs straight to a sealed south door (lock `tcenter`) for the future trauma center. When trauma opens, patients roll straight through to resus with no turns.
- Rooms on both sides of the hallway, each with its own door. Left: dispatch/tube hub, lab, donor center. Right: MTP and whole blood, RFID cold storage, plasma/platelets/thawer/TEG. Backup generator outside; tubes run to the academic center and the women's hospital.
- Women's accreta OR is now a double-width hybrid OR (`wide:2`, consumes the neighbor slot) with angio for in-room embolization. Rooms support `r.wide`. The women's pharmacy counter is in the family lounge; the old pharmacy room is the workroom.

## Women's hospital furnishing
- Labor rooms (mirrored left/right): window with curtains, flowers, IV pole and pump, partner recliner (partner sits while she labors), baby warmer (baby appears at delivery), peanut ball, rug, care-team whiteboard. Epidural pad stays by the door.
- Recovery: C-section/accreta moms (`p.mom`) get a bassinet with the baby beside the bed. Lobby baby-photo wall; furnished fertility waiting, family lounge, birthing suites, OB procedure room, triage, arrivals.
- Women's lobby has its own staff/equipment button spots (`BLD.w.off`) so buttons stay inside the wall.

## Women's center staffing (fix + upgrades)
- Fix: after L&D moves (wbirth), the OB anesthesia attendings (team `oba`) belong to the women's center (`TEAMS.oba.b='w'`) so they also do women's recovery post-op checks. Labor residents now walk into the labor rooms (old x-698 clamp was academic-only).
- `wattend2` L&D anesthesia attending (team `wl`, pacuHelp): labor rooms 6–10, goes to recovery first when 2+ wait. `wres`: resident in Gyn OR 1 + a second labor resident. `wfellow`: fellow in C-section 1 (high-risk), hemorrhage calls 6 s instead of 10. Total upgrades 207.
- Garden: camera maxX extends to WX+WW+200; family lounge has glass doors onto the garden; Green atrium seating button sits outside them.

## Level I Trauma Center (live 2026-12-15)
- Building `x` (x -572..760, y 4428..6330) below the blood bank; BLD.x has no lobby/board/surgeon spawning (`noBoard`). Every patient arrives through the resus bays: flights and ground EMS roll straight down the trauma route (x 305..375) through the blood bank's south door (`tcenter` lock).
- Layout: north wing (block room, procedure room, decon) over the step-down ward; resus hall with 6 bays in a U around a straight aisle (XBAYS) and Trauma Command (board, blood fridge, rapid TEG, airway carts, cric kit, EMS radio) at a glass counter facing the step-down; CT on rails into bay 3, X-ray, MRI on the east; OR corridor 1: Trauma OR 1, Hybrid OR (RAPTOR), Trauma OR 2, Burn OR; OR corridor 2: Ortho trauma OR, Acute care surgery OR, Trauma PACU (4→8), anesthesia workroom; back corridor: reading room, family consult, staff lounge/call, trauma offices, sterile core. The trauma route continues straight between both OR rows.
- Flow: when `tcenter` is owned the resus spots move to XBAYS (team `tca`, building x). After the airway, 50% go to a free trauma-center OR (trauma/raptor/burn → ICU), else step-down (`xs` pool, auto-discharge) or the Trauma ICU. Ortho trauma and ACS rooms get add-ons from step-down (`xAddOnTick`). Block room (`xblk`) and procedure room (`xproc`) are spot pads.
- Team `tca` (Trauma anesthesia attending, staffed by the CMS rule from its rooms + the bays). Old academic resus bays and old L&D show "renovation coming".
- Upgrades (15): tcenter, xor2, xstep, xhyb, xct (+25% airway pay), xburn, xpacu8, xortho, xblock, xacs, xproc, ximg (step-down 30% sooner), xwork (turnover 40% faster), xread (cases 10% faster), xfam (pay 10% more). Total 222.
- Big ORs (`bigORSet`): full team (second surgeon, scrub with back table and Mayo, circulator at a computer, second anesthesia provider), massive transfusion (rapid infuser, blood cooler, cell saver, Bair Hugger), US/TEE and line carts, suction, Bovie, trays, lead, OR whiteboard and X-ray viewer; head of the bed kept clear. Room names sit at the top of the big rooms. Bays have light booms, a Level 1 infuser and a Broselow tape; step-down has curtains, chairs and a nurse workstation.
- Bays are glass isolation rooms (areas x_b1..x_b6, defined before x_hall so they win areaOf), each with a sliding glass door facing the aisle and its own team (trauma surgeon, two nurses, RT, scribe; one nurse when idle). CT opens into bay 3, X-ray into bay 4.
- Two airway residents work the bays (resusResTick; drops spots that no longer exist). Trauma OR 2 and Ortho trauma OR have residents. The academic Trauma OR closes when the trauma center opens (closeBy 'tcenter'); closed rooms now send their staff away, and queued surgeons whose specialty has no open room go home.
- 2026-12-16: five bays, not six. Bays 2 and 5 (north and south, right of the aisle) had doors that opened into the east bays; now the east side is one big CT bay (bay 3, CT on rails and X-ray open into it) and every bay door opens onto the hall (bay 2 and 4 doors sit at the west end of their walls).

## Emptied academic rooms get new jobs (live 2026-12-16)
- `avasc`: the old academic Trauma OR (room id `trauma`) reopens as a Vascular hybrid OR (spec `vasc`, team `card`), via applyDefs.
- `astroke`: the old resus bay (a_resus) becomes a Neuro-IR stroke suite (spec `stroke`, fellow, team `neuro`, ICU pref Neuro ICU). Stroke codes skip pre-op and arrive by helicopter or ambulance (bringPatient).
- `aect` + `abronch`: the old L&D (a_ld) splits into an ECT suite (CRNA) and a bronchoscopy/EBUS suite (resident), run by a new NORA attending (team `nora`).
- Rooms flagged `after:'tcenter'` are hidden until the trauma center is open. Total upgrades 226.
- 2026-12-16: four bays. Imaging must never go through a bay: bay 3's space is now an imaging hallway (area `x_img`) with a wide door onto the resus hall; CT and X-ray open off it, with a CT control desk. MRI opens off OR corridor 1.

## Simulation Center (live 2026-12-16)
- Zone `q` at x SX=7000 across town (inSim; zoneOf 'q'), BLD.q with noBoard; shuttle stop VAN_Q in the front plaza; map pin q with routes to m/l/e. Bought on the main campus street (`simc`, pos [980,-92]).
- Inside as sketched: control room in the middle with one-way mirrors into the Sim OR, airway lab, sim trauma bay and sim labor room; ring hallway; labs, debrief rooms, mock orals, actor rooms, VR/wet lab, classroom on the outside. Outside: game-controller shape (grips hold the mannequin workshop and the course hall; D-pad and A/B/X/Y in the plaza, marquee, sim ambulance).
- Scenario pad in the control room (only while you're there): 25% faster inductions and emergences for 2 min (3 with debrief rooms). Courses (qclass) pay every ~20 s anywhere. Drill upgrades, one effect each: qmh PACU stays -15%, qair trauma airways faster, qus blocks faster, qlabor hemorrhage calls faster, qtrauma more bay patients to the OR, qoral resident/fellow cases -10%, qactor pre-op clearance faster, qvr courses +30%. Walkable areas q_* exist for the bot. Total upgrades 237.
- 2026-12-16: entrances. A west hallway (`x_west`, x -644..-572) runs the full length with doors into step-down, both OR corridors and the back corridor; staff entrance at its north end, family and visitor entrance with a drop-off at its south end. Ground EMS now unloads at the trauma center's own ambulance entrance on the east side (XAMB, off the road into OR corridor 1); helicopters still come down the trauma route.
- 2026-12-17: covered walkway from the trauma center's west hallway north to a new south door of the Trauma ICU pod (areas x_walk, x_walk2, x_wsp); staff entrance moved to the west wall of the west hallway.
- Furnishing sweep: `specGear(r)` gives the basic standard ORs their specialty gear (ortho scope tower and tourniquet, gen surg lap tower/CO2/Bovie, ENT coblator and headlight, peds warmer/peds airway cart/Broselow/teddy, breast gamma probe and specimen X-ray, face loupes/fat grafting/photo, body warmed fluids/binder/SCDs, procedure laser, gyn hysteroscopy tower and fluid management, IVF transvaginal ultrasound and tube warmer, NICU nurse in C-sections).

## Transplant Tower "Gift of Life" (live 2026-12-17)
- Building `y`, x -1320..-656, y 3880..6330, west of the trauma center; its east wall is the walkway / trauma west hallway wall (x -656), so the lobby and every corridor open onto the covered walkway to the ICUs. Standard lobby (board, pre-op, queue) at y0 4134; surgeons spawn from the walkway (spawn 'ytower').
- Rows: organ helipad + organ arrival desk; lobby (donor memorial wall); OR corridor 1 → Living donor OR (`ydonor`, spec `ldonor`) + Recipient OR (`ykid`, kidney, + kidney-pancreas with `ypanc`); corridor 2 → Liver OR (`yliver`) + Heart/lung OR (`yheart`); lab corridor → perfusion lab, islet lab (pad `yislet`), anesthesia workroom; back corridor → step-down (pool `y`, 4→8), HLA lab, evaluation clinic; family lodge.
- The academic Kidney/Liver/Heart-lung rooms close (closeBy ytower / yliver / yheart) and show "moved to the Transplant Tower"; the academic `tx` attending leaves. Kidney no longer recovers in the ICU (removed from BIG).
- Organ offer pager (`yoffer`): an offer every ~70–110 s; stand on the arrival-desk pad (or `ycoord` auto-accepts after 8 s) → helicopter with cooler on the tower helipad, bonus, and that transplant surgeon jumps the tower queue. Missed offers pass after 40 s.
- One effect each: yperf +15% tower transplant pay; ypaired +20% when donor and recipient ORs run together; yhla kidney 15% faster; yfellow liver room gets a fellow, liver and heart 10% faster; ywork turnover 40% faster; yclinic pre-op auto; ydir board; ylodge mood drain halved. Total upgrades 254.
