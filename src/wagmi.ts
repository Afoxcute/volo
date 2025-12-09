import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import {
  arbitrumSepolia,
} from "wagmi/chains";
import { http } from 'wagmi';
// import { taikoHekla as taikotemp } from "viem/_types/chains";

export const config = getDefaultConfig({
  appName: 'volo',
  projectId: '2c22698ed6fa65b5ab4a6acb4af0b952',
  chains: [arbitrumSepolia],
  ssr: true,
  transports: {
    [arbitrumSepolia.id]: http(
      'https://sepolia-rollup.arbitrum.io/rpc'
    ),
  },
});
