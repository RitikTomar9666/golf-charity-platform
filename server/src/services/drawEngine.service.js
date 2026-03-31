import { supabase } from "../config/supabase.js";

// Generate random draw numbers from user scores
export const generateRandomDraw = async () => {
  const numbers = [];
  while (numbers.length < 5) {
    const num = Math.floor(Math.random() * 45) + 1;
    if (!numbers.includes(num)) numbers.push(num);
  }
  return numbers.sort((a, b) => a - b);
};

// Generate algorithmic draw (weighted by most frequent scores)
export const generateAlgorithmicDraw = async () => {
  const { data: scores } = await supabase.from("golf_scores").select("score");

  if (!scores || scores.length === 0) return generateRandomDraw();

  // Count frequency of each score
  const freq = {};
  scores.forEach((s) => {
    freq[s.score] = (freq[s.score] || 0) + 1;
  });

  // Build weighted pool
  const pool = [];
  Object.entries(freq).forEach(([score, count]) => {
    for (let i = 0; i < count; i++) pool.push(Number(score));
  });

  // Pick 5 unique numbers from pool
  const picked = [];
  const poolCopy = [...pool];
  while (picked.length < 5 && poolCopy.length > 0) {
    const idx = Math.floor(Math.random() * poolCopy.length);
    const num = poolCopy[idx];
    if (!picked.includes(num)) picked.push(num);
    poolCopy.splice(idx, 1);
  }

  // Fill remaining with random if needed
  while (picked.length < 5) {
    const num = Math.floor(Math.random() * 45) + 1;
    if (!picked.includes(num)) picked.push(num);
  }

  return picked.sort((a, b) => a - b);
};

// Check matches for a user entry
export const checkMatches = (drawNumbers, userScores) => {
  const scoreValues = userScores.map((s) => s.score);
  return drawNumbers.filter((n) => scoreValues.includes(n)).length;
};

// Run full draw
export const runDraw = async (drawType = "random") => {
  const drawNumbers =
    drawType === "algorithmic"
      ? await generateAlgorithmicDraw()
      : await generateRandomDraw();

  // Get all active subscribers with 5 scores
  const { data: profiles } = await supabase
    .from("profiles")
    .select("id")
    .eq("subscription_status", "active");

  if (!profiles || profiles.length === 0)
    return { drawNumbers, entries: [], winners: [] };

  const entries = [];
  const winners = [];

  for (const profile of profiles) {
    const { data: scores } = await supabase
      .from("golf_scores")
      .select("score")
      .eq("user_id", profile.id);

    if (!scores || scores.length < 5) continue;

    const matchCount = checkMatches(drawNumbers, scores);
    const isWinner = matchCount >= 3;

    entries.push({
      user_id: profile.id,
      entry_numbers: scores.map((s) => s.score),
      match_count: matchCount,
      is_winner: isWinner,
    });

    if (isWinner) {
      winners.push({
        user_id: profile.id,
        match_count: matchCount,
        match_type:
          matchCount === 5
            ? "5-match"
            : matchCount === 4
              ? "4-match"
              : "3-match",
      });
    }
  }

  return { drawNumbers, entries, winners };
};
