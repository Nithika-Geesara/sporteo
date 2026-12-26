import { Wallet } from "lucide-react";

import PlayerSectionPlaceholder from "../../components/player/PlayerSectionPlaceholder";

function PlayerPayments() {
  return (
    <PlayerSectionPlaceholder
      title="Payments & Loyalty"
      description="Manage your Sporteo booking payments, download transaction receipts, and track loyalty points and reward tiers."
      icon={Wallet}
      plannedFeatures={[
        "View full payment and transaction history",
        "Track pending, completed, and refunded payments",
        "Monitor loyalty points, tier progress, and eligible discounts",
        "Secure gateway checkout with centralized backend fee calculation",
      ]}
    />
  );
}

export default PlayerPayments;
