// game/engine/simulateApproval.ts

export function simulateApproval(
  currentApproval: number,

  priceRate: number,

  supply: number,

  demand: number,
): number {
  const target = Math.max(
    0,
    100 - (priceRate - 1) * 40 - (supply < demand ? 40 : 0),
  );

  let approval = currentApproval;

  if (approval < target) approval++;

  if (approval > target) approval--;

  return approval;
}
