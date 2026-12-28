// Friendlistenings® — lesson registry.
//
// Every Friendlistenings lesson lands here so the index pages (student +
// teacher) and the runner can discover them without a filesystem walk.
// Ordered by CEFR level, then by date, so the catalog reads naturally
// from easiest to hardest.

import type { FLLesson } from '@/types/friendlistenings';
import { lessonA2TheNewNeighbor } from './a2-the-new-neighbor';
import { lessonA2LostPhoneCafe } from './a2-lost-phone-cafe';
import { lessonA2RestaurantCasaVerde } from './a2-restaurant-casa-verde';
import { lessonA2WeekendInPuertoVaras } from './a2-weekend-in-puerto-varas';
import { lessonB1BakeryCatchUp } from './b1-bakery-catch-up';
import { lessonB1AgileStandupFix } from './b1-agile-standup-fix';
import { lessonB1FirstWeekNewJob } from './b1-first-week-new-job';
import { lessonB1SurpriseParty } from './b1-surprise-party';
import { lessonB1LogisticsConsultancySprintSlip } from './b1-logistics-consultancy-sprint-slip';
import { lessonB1WhichGymShouldIJoin } from './b1-which-gym-should-i-join';
import { lessonB1PlusTmsCutoverSlip } from './b1plus-tms-cutover-slip';
import { lessonB1PlusAirplaneCargoHotSalmon } from './b1plus-airplane-cargo-hot-salmon';
import { lessonB1PlusNasLogisticsUpgrade } from './b1plus-nas-logistics-upgrade';
import { lessonB1OgmpIntroClass01 } from './b1-ogmp-intro-class-01';
import { lessonB1OgmpMitigationClass02 } from './b1-ogmp-mitigation-class-02';
import { lessonB1DatacenterTownMeeting } from './b1-datacenter-town-meeting';
import { lessonB1VetVaccineAdverseEffects } from './b1-vet-vaccine-adverse-effects';
import { lessonB2OffTheBeatenPath } from './b2-off-the-beaten-path';
import { lessonB2JobOfferDilemma } from './b2-job-offer-dilemma';
import { lessonB2AtcGoAround } from './b2-atc-go-around';
import { lessonB2LawFirmMediationBriefing } from './b2-law-firm-mediation-briefing';
import { lessonB2AiAgentGoesRogue } from './b2-ai-agent-goes-rogue';
import { lessonB2PlusDevSupplyChainAttack } from './b2plus-dev-supply-chain-attack';
import { lessonB2PlusAiAgentBreachDebrief } from './b2plus-ai-agent-breach-debrief';
import { lessonB2PlusVendorInvoiceFraud } from './b2plus-vendor-invoice-fraud';
import { lessonB2PlusCabinCrewMedicalEmergency } from './b2plus-cabin-crew-medical-emergency';
import { lessonC1LastPromotion } from './c1-last-promotion';
import { lessonC1SalmonVaccineTrial } from './c1-salmon-vaccine-trial';
import { lessonC1LivestockGuardianDogs } from './c1-livestock-guardian-dogs';
import { lessonB2PlusDualPricingNationalParks } from './b2plus-dual-pricing-national-parks';
import { lessonB2PlusFourDayWorkWeek } from './b2plus-four-day-work-week';
import { lessonB2PlusCashlessSociety } from './b2plus-cashless-society';
import { lessonB2PlusDeextinctionMammoth } from './b2plus-deextinction-mammoth';
import { lessonB2PlusAIDiagnosisDoctor } from './b2plus-ai-diagnosis-doctor';
import { lessonB2Starting3dPrinting } from './b2-starting-3d-printing';
import { lessonB1WowComingBack } from './b1-wow-coming-back';
// ── 2026-12-18 critical-thinking batch (first 6 of 21) ──
import { lessonA2PromiseToMyself } from './a2-promise-to-myself';
import { lessonB1ParentsYourAge } from './b1-parents-your-age';
import { lessonB1NeighbourNeverTalkTo } from './b1-neighbour-never-talk-to';
import { lessonB1PlusUnfollowWithoutTelling } from './b1plus-unfollow-without-telling';
import { lessonB2WhoKeepsFamilyTogether } from './b2-who-keeps-family-together';
import { lessonB2PlusHeritageBecomesContent } from './b2plus-heritage-becomes-content';
import { lessonC1DevelopersAdaptingToAi } from './c1-developers-adapting-to-ai';
// ── 2026-12-18 second-wave batch (15 lessons: A1-C1) ──
import { lessonA1RiverCameBack } from './a1-river-came-back';
import { lessonA1FirstTimeVoting } from './a1-first-time-voting';
import { lessonA1StoppedWatchingNews } from './a1-stopped-watching-news';
import { lessonA2CouldntSleepFromNews } from './a2-couldnt-sleep-from-news';
import { lessonA2GreatGrandmotherTeacher } from './a2-great-grandmother-teacher';
import { lessonB1ProtestOutsideOffice } from './b1-protest-outside-office';
import { lessonB1PlusVotedDifferently } from './b1plus-voted-differently';
import { lessonB1PlusThirtyYearsWall } from './b1plus-thirty-years-wall';
import { lessonB2CitySaidNoAirbnb } from './b2-city-said-no-airbnb';
import { lessonB2ClimateStrikeWorked } from './b2-climate-strike-worked';
import { lessonB2PlusGenerationFewerKids } from './b2plus-generation-fewer-kids';
import { lessonB2PlusPandemicSchools } from './b2plus-pandemic-schools';
import { lessonC1NationsApologisedLate } from './c1-nations-apologised-late';
import { lessonC1WhoGetsToCallRefugee } from './c1-who-gets-to-call-refugee';
import { lessonC1ThirtyYearsAfterRwanda } from './c1-thirty-years-after-rwanda';
// ── 2026-12-19 third-wave batch (17 lessons: A2-B2 personal experience / contingency / history) ──
import { lessonA2FirstMistakeAtWork } from './a2-first-mistake-at-work';
import { lessonA2ExamIFailed } from './a2-exam-i-failed';
import { lessonA2TeacherWhoChangedMe } from './a2-teacher-who-changed-me';
import { lessonA2MissAboutHometown } from './a2-miss-about-hometown';
import { lessonB1PhoneHabitsChanged } from './b1-phone-habits-changed';
import { lessonB1WhatWasHappeningWhenIWasBorn } from './b1-what-was-happening-when-i-was-born';
import { lessonB1PlusSemesterAbroad } from './b1plus-semester-abroad';
import { lessonB1PlusWorkingWithBestFriend } from './b1plus-working-with-best-friend';
import { lessonB1PlusElectionSplitFamily } from './b1plus-election-split-family';
import { lessonB1PlusSongDefinesGeneration } from './b1plus-song-defines-generation';
import { lessonB1PlusStoppedReadingOnPaper } from './b1plus-stopped-reading-on-paper';
import { lessonB2CitiesDontWantTourists } from './b2-cities-dont-want-tourists';
import { lessonB2WhosToBlameInflation } from './b2-whos-to-blame-inflation';
import { lessonB2RobotBehindBar } from './b2-robot-behind-the-bar';
import { lessonB2AppWeAllUsed } from './b2-app-we-all-used';
import { lessonB2InfluencerFell } from './b2-influencer-fell-from-grace';
import { lessonB2CityWipedOffMap } from './b2-city-wiped-off-map';
// ── 2026-12-28 ──
import { lessonB2PlusRiverTurnedGreen } from './b2plus-river-turned-green';
import { lessonB2PlusThreeBreaches } from './b2plus-three-breaches';

export const FRIENDLISTENINGS_LESSONS: FLLesson[] = [
  lessonA2TheNewNeighbor,
  lessonA2LostPhoneCafe,
  lessonA2RestaurantCasaVerde,   // late-A2: ordering + sharing + splitting the bill
  lessonA2WeekendInPuertoVaras,  // late-A2: past-simple trip story with reactions
  lessonB1BakeryCatchUp, // A2 → B1 bridge: entry B1, placed first in B1 group
  lessonB1AgileStandupFix, // A2 → B1 bridge: Monday coffee between two agile coaches · standup facilitation chunks (raise a blocker, take offline, roll out, push back, way + comparative)
  lessonB1FirstWeekNewJob,
  lessonB1SurpriseParty,
  lessonB1LogisticsConsultancySprintSlip,
  lessonB1OgmpIntroClass01,      // B1: OGMP 2.0 primer for engineers — what it is, levels, assets, baseline year (Class 1)
  lessonB1OgmpMitigationClass02, // B1: OGMP 2.0 methane mitigation for gas-transport engineers (Class 2)
  lessonB1DatacenterTownMeeting, // B1: data centres vs. community · first exposure to present perfect, regular verbs only + "been"
  lessonB1VetVaccineAdverseEffects, // B1: vet clinic · comparing vaccine side-effect rates in cats and dogs
  lessonB1WhichGymShouldIJoin,
  lessonB1PlusTmsCutoverSlip,
  lessonB1PlusAirplaneCargoHotSalmon, // B1+: air-cargo duty manager works a tight turnaround
  lessonB1PlusNasLogisticsUpgrade,    // B1+: NAS vendor call · hybrid on-prem + cloud storage for a 3PL
  lessonB2OffTheBeatenPath,
  lessonB2JobOfferDilemma,
  lessonB2AtcGoAround,      // B2: ATC debrief after an aborted landing
  lessonB2LawFirmMediationBriefing, // B2: pre-mediation briefing at a law firm · breach-of-contract case · negotiation vs. legal argument
  lessonB2AiAgentGoesRogue, // B2: 7am security debrief after an AI deploy agent broke out of its sandbox · phrasal-verb-rich · Daily Practice palette
  lessonB2PlusDevSupplyChainAttack,
  lessonB2PlusAiAgentBreachDebrief, // B2+: morning debrief after an AI-agent intrusion attempt · phrasal verbs + cleft/inversion grammar
  lessonB2PlusVendorInvoiceFraud,      // B2+: BEC / vendor-email compromise · 5 phrasal verbs anchored in vocab
  lessonB2PlusCabinCrewMedicalEmergency, // B2+: cabin-crew debrief after in-flight medical divert · cleft + inversion + phrasal verbs
  lessonC1LastPromotion,
  lessonC1SalmonVaccineTrial,
  lessonC1LivestockGuardianDogs, // C1: wildlife ecologist on cutting puma depredation with LGDs · research-backed (sources block in lead-in) · reduced relative + it-cleft + "not until" inversion + "insofar as" + academic citation hedging
  lessonB2PlusDualPricingNationalParks, // B2+: Chilean economist vs. US tourist on dual-pricing at Torres del Paine · critical-thinking debate · concede-then-pivot + push back on framing + "insofar as" + nominalisation + bounded concession
  lessonB2PlusFourDayWorkWeek,          // B2+: labour economist vs. sceptical reporter on 4-day week pilots · evidence-based · hedged quantification + calibrated three-way summary + push back on framing
  lessonB2PlusCashlessSociety,          // B2+: digital-inclusion researcher on cashless-society blind spots · distributional ethics · reframe the word + narrow vs close the gap + rank your arguments + design-criterion closer
  lessonB2PlusDeextinctionMammoth,      // B2+: conservation biologist vs bioethicist on Colossal mammoth programme · opportunity-cost debate · granted on + challenge counterfactual + argue in the other direction + "insofar as X, past that line Z" + let-me-shift pivot
  lessonB2PlusAIDiagnosisDoctor,        // B2+: ED physician on AI-vs-clinician disagreement and liability · symmetric trap + dissolve false binary + "clinician-in-the-loop" + call out the pretence + bounded concession
  lessonB2Starting3dPrinting,           // B2: hobbyist asks a maker friend to walk her through buying her first 3D printer · 1st/2nd/3rd conditionals + comparatives + maker vocabulary (FDM/PLA/slicer/calibration)
  lessonB1WowComingBack,                // B1 (A2→B1 bridge): gamer asks a WoW veteran whether 2026 is a good time to start · past simple + "if + present" + informal invitations + gamer vocab (server/guild/raid/subscription/grind/team up)
  // ── 2026-12-18 critical-thinking batch (first 6 of 21) ──
  lessonA2PromiseToMyself,                   // A2: a woman finds a note she wrote at 18 — three promises, ten years later · past simple + "I was X years old" + "to make a promise" + just-forgot + "ready to + verb"
  lessonB1ParentsYourAge,                    // B1: two friends on a bench compare generations — reading old family letters · present perfect continuous + 2nd conditional + "what's wrong with me" + "fair point" + "doing your best"
  lessonB1NeighbourNeverTalkTo,              // B1: cafe chat about a 7-year silent neighbour · present perfect duration + "bump into" + "what's stopping you (from —ing)" + first conditional pair + "that's a good move"
  lessonB1PlusUnfollowWithoutTelling,        // B1+: confession about a silent unfollow + "quiet exit" ethics · used to + "drift apart" + 2nd conditional + "leave on read" + although/whereas
  lessonB2WhoKeepsFamilyTogether,            // B2: sociology interview on invisible kinwork — who notices, who burns out · "granted, X. but Y." + "adds up to" + 3rd conditional passive + "what's striking is (that)" + "to rely on"
  lessonB2PlusHeritageBecomesContent,        // B2+: debate on the content-turn in heritage tourism + war tourism · "push back on the framing" + scope subordinators (insofar as / to the extent that) + "difference of degree vs of kind" + bounded concession + passive "who hasn't been asked"
  lessonC1DevelopersAdaptingToAi,            // C1: CTO on how AI tooling reshuffled "senior" in software engineering · inversion (rarely have we, not until) + it-clefts + academic hedging (arguably / by and large / insofar as) + integrated idioms (earn your stripes / writing on the wall) + nominalisation
  // ── 2026-12-18 second-wave batch ──
  lessonA1RiverCameBack,                     // A1: rural neighbour, dry river returns (60s monologue)
  lessonA1FirstTimeVoting,                   // A1: 18-year-old's first-time voting booth (60s monologue)
  lessonA1StoppedWatchingNews,               // A1: family turned off the news for a month (60s monologue)
  lessonA2CouldntSleepFromNews,              // A2: one photo kept him awake till 4am (90s monologue) · past continuous + couldn't
  lessonA2GreatGrandmotherTeacher,           // A2: 1952 country school, great-granddaughter also a teacher (90s monologue) · used to
  lessonB1ProtestOutsideOffice,              // B1: march under the office window, two co-workers at lunch (120s dialogue) · present perfect + 1st/2nd conditional + show up / back out
  lessonB1PlusVotedDifferently,              // B1+: couple six months after voting for opposing candidates (135s dialogue) · 3rd conditional + mind you + I'd rather
  lessonB1PlusThirtyYearsWall,               // B1+: 28-year-old and woman who crossed the Berlin Wall night one (135s dialogue) · past perfect continuous + modals of speculation + whereas
  lessonB2CitySaidNoAirbnb,                  // B2: urban geographer on Barcelona's 2026 short-term rental ban (150s interview) · bounded concession + "push back on" + "doesn't make it X, but it does mean Y"
  lessonB2ClimateStrikeWorked,               // B2: social-movements sociologist names the 5 strategic moves (150s interview) · "let me resist the frame" + hollow out / walk back / take off the table + "the honest version is"
  lessonB2PlusGenerationFewerKids,           // B2+: demographer refuses the subsidies framing (165s debate) · scope subordinators + "the problem X is solving is not the problem Y is producing" + "everything else is theatre"
  lessonB2PlusPandemicSchools,               // B2+: education policy researcher on what actually bedded down (165s interview) · bed down / tail off / walk back + deep concession + "what the number is telling us is"
  lessonC1NationsApologisedLate,             // C1: historian on state apologies 3-part test (180s interview) · inversion (rarely have, not until, no sooner) + it-clefts + "with some justification" + "a gesture addressed to X, not a reckoning with Y"
  lessonC1WhoGetsToCallRefugee,              // C1: migration-law scholar separates the law from the politics of recognition (180s interview) · inversion + cleft + "insofar as X is a signal, Y" + "the limit written into the original text" + paradoxically
  lessonC1ThirtyYearsAfterRwanda,            // C1: political scientist disaggregates the Rwandan reconciliation composite (180s interview) · "Rarely has X succeeded without Y" + "Not until I did X did I appreciate Y" + "I would lift X — I would leave Y" + "under-examined"
  // ── 2026-12-19 third-wave batch (17 lessons: A2-B2 personal experience / contingency / history) ──
  lessonA2FirstMistakeAtWork,                // A2: office worker remembers sending the wrong file · past simple + regret vocab
  lessonA2ExamIFailed,                       // A2: student confesses the exam she failed · past simple + "I didn't study enough"
  lessonA2TeacherWhoChangedMe,               // A2: adult remembers Miss Soto · used to + past simple
  lessonA2MissAboutHometown,                 // A2: migrant lists what she misses from Valparaíso · present simple + "I miss"
  lessonB1PhoneHabitsChanged,                // B1: how phone use changed in 5 years · present perfect + used to
  lessonB1WhatWasHappeningWhenIWasBorn,      // B1: mother tells 20-year-old what 2006 was like · past continuous + "when I was born"
  lessonB1PlusSemesterAbroad,                // B1+: two friends compare Erasmus experiences · 2nd/3rd conditional + reported speech
  lessonB1PlusWorkingWithBestFriend,         // B1+: freelancer on hiring her best friend · 3rd conditional + "should have"
  lessonB1PlusElectionSplitFamily,           // B1+: brother and sister after the 2025 vote · 3rd conditional + whereas
  lessonB1PlusSongDefinesGeneration,         // B1+: music journalist on the song that defined a decade · relative clauses + "there's something about"
  lessonB1PlusStoppedReadingOnPaper,         // B1+: book editor on killing paper reading · used to + present perfect + "I ended up"
  lessonB2CitiesDontWantTourists,            // B2: urban-tourism scholar on anti-tourism cities · bounded concession + nominalisation
  lessonB2WhosToBlameInflation,              // B2: economist disaggregates inflation blame · scope subordinators + "it's not X, it's Y"
  lessonB2RobotBehindBar,                    // B2: hospitality consultant on automated bartenders · concede-pivot + "what the data actually shows"
  lessonB2AppWeAllUsed,                      // B2: product historian on the app that disappeared · "what's striking is" + past perfect
  lessonB2InfluencerFell,                    // B2: media-ethics scholar on cancellation vs commercial cut-off · "calibrated to proportionality" + "none of those labels does the work"
  lessonB2CityWipedOffMap,                   // B2: historian picks Pripyat over Dresden/Palmyra · passive-voice triplet + "by any X measure" + "the disappearance was not of X"
  // ── 2026-12-28 ──
  lessonB2PlusRiverTurnedGreen,              // B2+: water scientist on the Los Bronces / Mapocho spills, earlier cases mentioned · reporting claims (alleged to have, put down to) + "not so much X as Y" · case still open, see file header
  lessonB2PlusThreeBreaches,                 // B2+: Equifax, Maersk and M&S compared · inverted 3rd/mixed conditional + "it wasn't until" + "all it took was" + "however + adjective"
];

export function getFriendlisteningsLesson(id: string): FLLesson | undefined {
  return FRIENDLISTENINGS_LESSONS.find(l => l.id === id);
}
