/**
 * Flow Configuration
 * 
 * This file contains the configuration for Flow blockchain integration,
 * including contract addresses and network settings.
 */

export const FLOW_CONFIG = {
  // Network configuration
  network: process.env.NEXT_PUBLIC_FLOW_NETWORK || "testnet",
  accessNode: process.env.NEXT_PUBLIC_FLOW_ACCESS_NODE || "https://access-testnet.onflow.org",
  discoveryWallet: process.env.NEXT_PUBLIC_FLOW_DISCOVERY_WALLET || "https://fcl-discovery.onflow.org/testnet/authn",
  
  // Contract addresses (from deployed contracts)
  contracts: {
    // Our deployed contracts (fresh deployment on new account)
    CampaignManager: process.env.NEXT_PUBLIC_CAMPAIGN_MANAGER_ADDRESS || "0x8e87c08232b467a3",
    MilestoneNFT: process.env.NEXT_PUBLIC_MILESTONE_NFT_ADDRESS || "0x8e87c08232b467a3",
    Counter: process.env.NEXT_PUBLIC_COUNTER_ADDRESS || "0x8e87c08232b467a3",
    
    // Standard Flow contracts (Testnet)
    NFTStorefrontV2: process.env.NEXT_PUBLIC_NFT_STOREFRONT_V2_ADDRESS || "0x2d55b98eb200daef",
    MetadataViews: process.env.NEXT_PUBLIC_METADATA_VIEWS_ADDRESS || "0x631e88ae7f1d7c20",
    ViewResolver: process.env.NEXT_PUBLIC_VIEW_RESOLVER_ADDRESS || "0x631e88ae7f1d7c20",
    NonFungibleToken: process.env.NEXT_PUBLIC_NON_FUNGIBLE_TOKEN_ADDRESS || "0x631e88ae7f1d7c20",
    FungibleToken: process.env.NEXT_PUBLIC_FUNGIBLE_TOKEN_ADDRESS || "0x9a0766d93b6608b7",
    FlowToken: process.env.NEXT_PUBLIC_FLOW_TOKEN_ADDRESS || "0x7e60df042a9c0868",
  },
  
  // App configuration
  app: {
    title: "flowfuel",
    icon: "https://i.imgur.com/r23Zhvu.png",
  }
} as const;

// Helper function to get contract address
export const getContractAddress = (contractName: keyof typeof FLOW_CONFIG.contracts): string => {
  return FLOW_CONFIG.contracts[contractName];
};

// Helper function to check if we're on testnet
export const isTestnet = (): boolean => {
  return FLOW_CONFIG.network === "testnet";
};

// Helper function to check if we're on mainnet
export const isMainnet = (): boolean => {
  return FLOW_CONFIG.network === "mainnet";
};

export default FLOW_CONFIG;
