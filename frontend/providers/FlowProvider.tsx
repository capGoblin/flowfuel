"use client";

import { ReactNode } from "react";
import * as fcl from "@onflow/fcl";
import { FLOW_CONFIG } from "@/lib/flow-config";

// Configure FCL with our deployed contract addresses
fcl
  .config()
  .put("accessNode.api", FLOW_CONFIG.accessNode)
  .put("discovery.wallet", FLOW_CONFIG.discoveryWallet)
  .put("flow.network", FLOW_CONFIG.network)
  .put("app.detail.title", FLOW_CONFIG.app.title)
  .put("app.detail.icon", FLOW_CONFIG.app.icon)
  // Contract addresses
  .put("0xCampaignManager", FLOW_CONFIG.contracts.CampaignManager)
  .put("0xMilestoneNFT", FLOW_CONFIG.contracts.MilestoneNFT)
  .put("0xCounter", FLOW_CONFIG.contracts.Counter)
  .put("0xNFTStorefrontV2", FLOW_CONFIG.contracts.NFTStorefrontV2)
  .put("0xMetadataViews", FLOW_CONFIG.contracts.MetadataViews)
  .put("0xViewResolver", FLOW_CONFIG.contracts.ViewResolver)
  .put("0xNonFungibleToken", FLOW_CONFIG.contracts.NonFungibleToken)
  .put("0xFungibleToken", FLOW_CONFIG.contracts.FungibleToken)
  .put("0xFlowToken", FLOW_CONFIG.contracts.FlowToken);

interface FlowProviderProps {
  children: ReactNode;
}

export default function FlowProvider({ children }: FlowProviderProps) {
  return <>{children}</>;
}
