import { supabase } from "../config/supabase.js";

const SUBSCRIPTION_PRICE = 10; // £10 per month
const PRIZE_POOL_PERCENT = 0.6; // 60% goes to prize pool
const CHARITY_PERCENT = 0.1; // 10% minimum to charity

export const calculatePrizePool = async () => {
  const { count } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("subscription_status", "active");

  const totalRevenue = (count || 0) * SUBSCRIPTION_PRICE;
  const totalPool = totalRevenue * PRIZE_POOL_PERCENT;

  return {
    totalSubscribers: count || 0,
    totalRevenue,
    totalPool,
    jackpot: totalPool * 0.4, // 40%
    pool4Match: totalPool * 0.35, // 35%
    pool3Match: totalPool * 0.25, // 25%
    charityTotal: totalRevenue * CHARITY_PERCENT,
  };
};

export const distributePrizes = (poolData, winners) => {
  const fiveMatch = winners.filter((w) => w.match_count === 5);
  const fourMatch = winners.filter((w) => w.match_count === 4);
  const threeMatch = winners.filter((w) => w.match_count === 3);

  const distributed = [];

  // 5-match jackpot
  if (fiveMatch.length > 0) {
    const share = poolData.jackpot / fiveMatch.length;
    fiveMatch.forEach((w) => distributed.push({ ...w, prize_amount: share }));
  }

  // 4-match
  if (fourMatch.length > 0) {
    const share = poolData.pool4Match / fourMatch.length;
    fourMatch.forEach((w) => distributed.push({ ...w, prize_amount: share }));
  }

  // 3-match
  if (threeMatch.length > 0) {
    const share = poolData.pool3Match / threeMatch.length;
    threeMatch.forEach((w) => distributed.push({ ...w, prize_amount: share }));
  }

  return distributed;
};
