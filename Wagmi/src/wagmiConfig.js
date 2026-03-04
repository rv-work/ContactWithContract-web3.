import { http, createConfig } from 'wagmi'
import { metaMask } from '@wagmi/connectors'

const hardhatLocal = {
  id: 31337,
  name: 'Hardhat',
  nativeCurrency: {
    name: 'Ether',
    symbol: 'ETH',
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ['http://127.0.0.1:8545'],
    },
  },
};

export const config = createConfig({
  chains: [hardhatLocal],
  connectors: [metaMask()],
  transports: {
    [hardhatLocal.id]: http('http://127.0.0.1:8545'), 
  },
});
