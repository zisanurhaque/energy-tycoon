"use client";

import { Landmark } from "lucide-react";

import type { GameState } from "@/types/GameStatsType";

import GameSection from "../ui/GameSection";
import StatCard from "../ui/StatCard";
import GameButton from "../ui/GameButton";
import InfoRow from "../ui/InfoRow";

interface FinancePanelProps {
  gameState: GameState;
  onTakeLoan(): void;
  onRepayLoan(): void;
  onBuyCarbonCredits(): void;
  onSetPrice(rate: number): void;
}

export default function FinancePanel({
  gameState,
  onTakeLoan,
  onRepayLoan,
  onBuyCarbonCredits,
  onSetPrice,
}: FinancePanelProps) {
  const canRepay = gameState.funds >= 100000 && gameState.debt >= 100000;

  const canBuyCredits =
    gameState.funds >= 250000 && gameState.carbonEmission > 0;

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto space-y-3 p-3">
        {/* Debt */}

        <StatCard
          icon={<Landmark size={14} />}
          title="Debt"
          value={`$${(gameState.debt / 1000).toFixed(0)}k`}
        />

        {/* Banking */}

        <GameSection title="Banking">
          <InfoRow label="Interest" value="1.5% / hr" />

          <div className="grid grid-cols-2 gap-2 pt-2">
            <GameButton onClick={onTakeLoan}>Borrow</GameButton>

            <GameButton
              variant="success"
              disabled={!canRepay}
              onClick={onRepayLoan}
            >
              Repay
            </GameButton>
          </div>
        </GameSection>

        {/* Pricing */}

        <GameSection title="Energy Pricing">
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((price) => {
              const active = gameState.energyPriceRate === price;

              return (
                <button
                  key={price}
                  onClick={() => onSetPrice(price)}
                  className={`rounded-lg border text-xs font-semibold transition h-14
                  ${
                    active
                      ? "border-blue-500 bg-blue-600 text-white"
                      : "border-slate-200 bg-slate-50 hover:bg-slate-100"
                  }`}
                >
                  <div>
                    {price === 1 && "Low"}
                    {price === 2 && "Market"}
                    {price === 3 && "High"}
                  </div>

                  <div className="text-[10px] opacity-80">${price}/MW</div>
                </button>
              );
            })}
          </div>
        </GameSection>

        {/* Carbon */}

        <GameSection title="Carbon Offset">
          <InfoRow label="Reduction" value="5,000 CO₂" />
          <InfoRow label="Cost" value="$250k" />

          <div className="pt-2">
            <GameButton
              variant="success"
              disabled={!canBuyCredits}
              onClick={onBuyCarbonCredits}
            >
              Buy Credits
            </GameButton>
          </div>
        </GameSection>
      </div>
    </div>
  );
}
