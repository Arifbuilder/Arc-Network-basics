import { createWalletClient, custom } from "viem";
import { defineChain } from "viem";

export const arcTestnet = defineChain({
  id: 5042002,
  name: "Arc Testnet",
  nativeCurrency: {
    name: "USDC",
    symbol: "USDC",
    decimals: 6,
  },
  rpcUrls: {
    default: {
      http: ["https://rpc.testnet.arc.network"],
    },
  },
  blockExplorers: {
    default: {
      name: "ArcScan",
      url: "https://testnet.arcscan.app",
    },
  },
  testnet: true,
});

export function getWalletClient() {
  if (!window.ethereum) {
    throw new Error("MetaMask is not installed.");
  }

  return createWalletClient({
    chain: arcTestnet,
    transport: custom(window.ethereum),
  });
}