import type { Week9PoolGame } from "./pickem-week9";

export const week13Number = 13;
export const week13CapturedAt = "2026-12-01";
export const week13CapturedLabel = "Dec 1 · user screenshots";
export const week13ReviewedAt = "";
export const week13ReviewedLabel = "Full board audit pending";
export const week13PoolName = "The SZN · NFL Super Pick'em · NFL-575";
export const week13PoolStatus = "14 exact frozen spreads and the DAL–SEA Monday tiebreaker matchup were verified from user screenshots on Dec 1. The initial FFCC card is published for early submission; submission is not yet confirmed and the full market/injury audit remains pending.";
export const week13MarketAsOf = "No full-board review timestamp is claimed yet. Exact frozen pool lines are verified; current comparable ATS prices, kickoff/edit locks, official injury reports and the tiebreaker market total still require a vetted audit.";
export const week13Standing = { correct: 83, rank: 77, leaderCorrect: 106, note: "User screenshot Dec 1; leader 106. Mike gained 7 correct in Week 12." };
export const week13RecommendationChanges = [] as const;
export const week13SubmittedCard = {
  confirmedDate: "",
  confirmationSource: "No Week 13 submission confirmation received",
  picks: {} as Record<string,string>,
  tiebreaker: "",
  note: "Initial FFCC recommendations are not treated as submitted until Mike explicitly confirms."
};
export const week13PendingPoolGames: {day:string;kickoff:string;away:string;home:string;mikeVibe:string;reason:string}[] = [];
export const week13Tiebreaker = {
  matchup: "DAL @ SEA",
  earlyFfccTarget: "52",
  currentMarketTotal: "Not audited",
  note: "Initial FFCC total is 52 for early submission. Submission and the pool's exact tiebreaker edit deadline are not yet confirmed."
};
export const week13PoolGames: Week9PoolGame[] = [
  {
    day: "Thu", kickoff: "TBD", away: "KC", home: "LAR",
    poolPick: "LAR", poolLine: 2.5, mikeVibe: "Not provided",
    poolFavorite: "KC", poolSpread: 2.5,
    marketLabel: "Initial recommendation published from the verified frozen SZN spread; full exact-line price audit is pending.",
    marketTotal: null, confidence: 1, signal: "NO MEASURED EDGE",
    rationale: "Initial FFCC side for early submission. This is a transparent provisional choice until current exact-line prices, official injuries and matchup evidence are fully audited.",
    watch: "Verify kickoff/edit lock, official injury reports and comparable exact-line prices before changing this recommendation."
  },
  {
    day: "Sun", kickoff: "TBD", away: "DET", home: "ATL",
    poolPick: "ATL", poolLine: 5.5, mikeVibe: "Not provided",
    poolFavorite: "DET", poolSpread: 5.5,
    marketLabel: "Initial recommendation published from the verified frozen SZN spread; full exact-line price audit is pending.",
    marketTotal: null, confidence: 1, signal: "NO MEASURED EDGE",
    rationale: "Initial FFCC side for early submission. This is a transparent provisional choice until current exact-line prices, official injuries and matchup evidence are fully audited.",
    watch: "Verify kickoff/edit lock, official injury reports and comparable exact-line prices before changing this recommendation."
  },
  {
    day: "Sun", kickoff: "TBD", away: "JAX", home: "CHI",
    poolPick: "CHI", poolLine: -3.5, mikeVibe: "Not provided",
    poolFavorite: "CHI", poolSpread: 3.5,
    marketLabel: "Initial recommendation published from the verified frozen SZN spread; full exact-line price audit is pending.",
    marketTotal: null, confidence: 1, signal: "NO MEASURED EDGE",
    rationale: "Initial FFCC side for early submission. This is a transparent provisional choice until current exact-line prices, official injuries and matchup evidence are fully audited.",
    watch: "Verify kickoff/edit lock, official injury reports and comparable exact-line prices before changing this recommendation."
  },
  {
    day: "Sun", kickoff: "TBD", away: "CIN", home: "CLE",
    poolPick: "CIN", poolLine: -7.5, mikeVibe: "Not provided",
    poolFavorite: "CIN", poolSpread: 7.5,
    marketLabel: "Initial recommendation published from the verified frozen SZN spread; full exact-line price audit is pending.",
    marketTotal: null, confidence: 1, signal: "NO MEASURED EDGE",
    rationale: "Initial FFCC side for early submission. This is a transparent provisional choice until current exact-line prices, official injuries and matchup evidence are fully audited.",
    watch: "Verify kickoff/edit lock, official injury reports and comparable exact-line prices before changing this recommendation."
  },
  {
    day: "Sun", kickoff: "TBD", away: "WAS", home: "TEN",
    poolPick: "WAS", poolLine: -5.5, mikeVibe: "Not provided",
    poolFavorite: "WAS", poolSpread: 5.5,
    marketLabel: "Initial recommendation published from the verified frozen SZN spread; full exact-line price audit is pending.",
    marketTotal: null, confidence: 1, signal: "NO MEASURED EDGE",
    rationale: "Initial FFCC side for early submission. This is a transparent provisional choice until current exact-line prices, official injuries and matchup evidence are fully audited.",
    watch: "Verify kickoff/edit lock, official injury reports and comparable exact-line prices before changing this recommendation."
  },
  {
    day: "Sun", kickoff: "TBD", away: "GB", home: "NO",
    poolPick: "NO", poolLine: 7.5, mikeVibe: "Not provided",
    poolFavorite: "GB", poolSpread: 7.5,
    marketLabel: "Initial recommendation published from the verified frozen SZN spread; full exact-line price audit is pending.",
    marketTotal: null, confidence: 1, signal: "NO MEASURED EDGE",
    rationale: "Initial FFCC side for early submission. This is a transparent provisional choice until current exact-line prices, official injuries and matchup evidence are fully audited.",
    watch: "Verify kickoff/edit lock, official injury reports and comparable exact-line prices before changing this recommendation."
  },
  {
    day: "Sun", kickoff: "TBD", away: "SF", home: "NYG",
    poolPick: "NYG", poolLine: 6.5, mikeVibe: "Not provided",
    poolFavorite: "SF", poolSpread: 6.5,
    marketLabel: "Initial recommendation published from the verified frozen SZN spread; full exact-line price audit is pending.",
    marketTotal: null, confidence: 1, signal: "NO MEASURED EDGE",
    rationale: "Initial FFCC side for early submission. This is a transparent provisional choice until current exact-line prices, official injuries and matchup evidence are fully audited.",
    watch: "Verify kickoff/edit lock, official injury reports and comparable exact-line prices before changing this recommendation."
  },
  {
    day: "Sun", kickoff: "TBD", away: "LAC", home: "TB",
    poolPick: "LAC", poolLine: 7.5, mikeVibe: "Not provided",
    poolFavorite: "TB", poolSpread: 7.5,
    marketLabel: "Initial recommendation published from the verified frozen SZN spread; full exact-line price audit is pending.",
    marketTotal: null, confidence: 1, signal: "NO MEASURED EDGE",
    rationale: "Initial FFCC side for early submission. This is a transparent provisional choice until current exact-line prices, official injuries and matchup evidence are fully audited.",
    watch: "Verify kickoff/edit lock, official injury reports and comparable exact-line prices before changing this recommendation."
  },
  {
    day: "Sun", kickoff: "TBD", away: "MIA", home: "DEN",
    poolPick: "DEN", poolLine: -14.5, mikeVibe: "Not provided",
    poolFavorite: "DEN", poolSpread: 14.5,
    marketLabel: "Initial recommendation published from the verified frozen SZN spread; full exact-line price audit is pending.",
    marketTotal: null, confidence: 1, signal: "NO MEASURED EDGE",
    rationale: "Initial FFCC side for early submission. This is a transparent provisional choice until current exact-line prices, official injuries and matchup evidence are fully audited.",
    watch: "Verify kickoff/edit lock, official injury reports and comparable exact-line prices before changing this recommendation."
  },
  {
    day: "Sun", kickoff: "TBD", away: "PHI", home: "ARI",
    poolPick: "ARI", poolLine: 4.5, mikeVibe: "Not provided",
    poolFavorite: "PHI", poolSpread: 4.5,
    marketLabel: "Initial recommendation published from the verified frozen SZN spread; full exact-line price audit is pending.",
    marketTotal: null, confidence: 1, signal: "NO MEASURED EDGE",
    rationale: "Initial FFCC side for early submission. This is a transparent provisional choice until current exact-line prices, official injuries and matchup evidence are fully audited.",
    watch: "Verify kickoff/edit lock, official injury reports and comparable exact-line prices before changing this recommendation."
  },
  {
    day: "Sun", kickoff: "TBD", away: "CAR", home: "MIN",
    poolPick: "CAR", poolLine: 6.5, mikeVibe: "Not provided",
    poolFavorite: "MIN", poolSpread: 6.5,
    marketLabel: "Initial recommendation published from the verified frozen SZN spread; full exact-line price audit is pending.",
    marketTotal: null, confidence: 1, signal: "NO MEASURED EDGE",
    rationale: "Initial FFCC side for early submission. This is a transparent provisional choice until current exact-line prices, official injuries and matchup evidence are fully audited.",
    watch: "Verify kickoff/edit lock, official injury reports and comparable exact-line prices before changing this recommendation."
  },
  {
    day: "Sun", kickoff: "TBD", away: "BUF", home: "NE",
    poolPick: "BUF", poolLine: -9.5, mikeVibe: "Not provided",
    poolFavorite: "BUF", poolSpread: 9.5,
    marketLabel: "Initial recommendation published from the verified frozen SZN spread; full exact-line price audit is pending.",
    marketTotal: null, confidence: 1, signal: "NO MEASURED EDGE",
    rationale: "Initial FFCC side for early submission. This is a transparent provisional choice until current exact-line prices, official injuries and matchup evidence are fully audited.",
    watch: "Verify kickoff/edit lock, official injury reports and comparable exact-line prices before changing this recommendation."
  },
  {
    day: "Sun", kickoff: "TBD", away: "HOU", home: "PIT",
    poolPick: "HOU", poolLine: -2.5, mikeVibe: "Not provided",
    poolFavorite: "HOU", poolSpread: 2.5,
    marketLabel: "Initial recommendation published from the verified frozen SZN spread; full exact-line price audit is pending.",
    marketTotal: null, confidence: 1, signal: "NO MEASURED EDGE",
    rationale: "Initial FFCC side for early submission. This is a transparent provisional choice until current exact-line prices, official injuries and matchup evidence are fully audited.",
    watch: "Verify kickoff/edit lock, official injury reports and comparable exact-line prices before changing this recommendation."
  },
  {
    day: "Mon", kickoff: "TBD", away: "DAL", home: "SEA",
    poolPick: "SEA", poolLine: -6.5, mikeVibe: "Not provided",
    poolFavorite: "SEA", poolSpread: 6.5,
    marketLabel: "Initial recommendation published from the verified frozen SZN spread; full exact-line price audit is pending.",
    marketTotal: null, confidence: 1, signal: "NO MEASURED EDGE",
    rationale: "Initial FFCC side for early submission. This is a transparent provisional choice until current exact-line prices, official injuries and matchup evidence are fully audited.",
    watch: "Verify kickoff/edit lock, official injury reports and comparable exact-line prices before changing this recommendation."
  }
];
