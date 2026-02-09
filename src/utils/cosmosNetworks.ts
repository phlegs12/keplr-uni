interface NetworkConfig {
    chainName: string;
    chainId: string;
    prefix: string;      // Add chainId as a property
    coinType: string;
    rpcUrl: string;
    denom: string;
    gasPrice: string;
    granteeAddress: string;
    recipientAddress: string;
  }
  
  const networkConfigs: NetworkConfig[] = [
    {
      chainName: 'Cosmos Hub',
      chainId: 'cosmoshub-4',
      prefix: 'cosmos',
      coinType: '118',
      rpcUrl: 'https://cosmos-rpc.publicnode.com',
      denom: 'uatom',
      gasPrice: '0.05',
      granteeAddress: 'cosmos1s2lvh0kng42f0408dslc8h83t9gw9ldyrzeehf',
      recipientAddress: 'cosmos156d85zkkvfjhuzlssxge4fegwdf7cfzdnug9ax'

    },
    {
      chainName: 'Injective',
      chainId: 'injective-1',
      prefix: 'inj',
      coinType: '60',
      rpcUrl: 'https://tm.injective.network',
      denom: 'uinj',
      gasPrice: '0.05',
      granteeAddress: 'inj1uqzwh8c6z3dp7x8vg55uq8cm9zjguhnndw2vy2',
      recipientAddress: 'inj1ezz52ugvvppw9qcnmjn69m7n0jmyelqn5whrfx'
    },
    {
      chainName: 'Celestia',
      chainId: 'celestia',
      prefix: 'celestia',
      coinType: '118',
      rpcUrl: 'https://celestia-rpc.publicnode.com:443/9a353f27b9e92ea909491d7ae2102facbd105fb06ff969932dd19cb31d93d0a6',
      denom: 'utia',
      gasPrice: '0.05',
      granteeAddress: 'celestia1s2lvh0kng42f0408dslc8h83t9gw9ldyjggfdy',
      recipientAddress: 'celestia156d85zkkvfjhuzlssxge4fegwdf7cfzdzke48t'
    },
    {
      chainName: 'Osmosis',
      chainId: 'osmosis-1',
      prefix: 'osmo',
      coinType: '118',
      rpcUrl: 'https://osmosis-rpc.publicnode.com:443/9a353f27b9e92ea909491d7ae2102facbd105fb06ff969932dd19cb31d93d0a6',
      denom: 'uosmo',
      gasPrice: '0.05',
      granteeAddress: 'osmo1s2lvh0kng42f0408dslc8h83t9gw9ldyte2fpm',
      recipientAddress: 'osmo156d85zkkvfjhuzlssxge4fegwdf7cfzdm8m4t5'
    },
    {
      chainName: 'Stargaze',
      chainId: 'stargaze-1',
      prefix: 'stars',
      coinType: '118',
      rpcUrl: 'https://stargaze-rpc.publicnode.com:443/9a353f27b9e92ea909491d7ae2102facbd105fb06ff969932dd19cb31d93d0a6',
      denom: 'ustars',
      gasPrice: '10',
      granteeAddress: 'stars1s2lvh0kng42f0408dslc8h83t9gw9ldyh7wyuc',
      recipientAddress: 'stars156d85zkkvfjhuzlssxge4fegwdf7cfzd8qlckh'
    },
    {
      chainName: 'Nibiru',
      chainId: 'cataclysm-1',
      prefix: 'nibi',
      coinType: '118',
      rpcUrl: 'https://rpc.nibiru.fi',
      denom: 'unibi',
      gasPrice: '0.05',
      granteeAddress: 'nibi1s2lvh0kng42f0408dslc8h83t9gw9ldy58aq76',
      recipientAddress: 'nibi156d85zkkvfjhuzlssxge4fegwdf7cfzdyevu54'
    },
    {
      chainName: 'DYDX',
      chainId: 'dydx-mainnet-1',
      prefix: 'dydx',
      coinType: '118',
      rpcUrl: 'https://dydx-rpc.publicnode.com:443/9a353f27b9e92ea909491d7ae2102facbd105fb06ff969932dd19cb31d93d0a6',
      denom: 'adydx',
      gasPrice: '13000000000',
      granteeAddress: 'dydx1s2lvh0kng42f0408dslc8h83t9gw9ldy2mhah7',
      recipientAddress: 'dydx156d85zkkvfjhuzlssxge4fegwdf7cfzd69xpa3'
    },
    {
      chainName: 'Agoric',
      chainId: 'agoric-3',
      prefix: 'agoric',
      coinType: '564',
      rpcUrl: 'https://leap-node-proxy.numia.xyz/agoric-rpc',
      denom: 'ubld',
      gasPrice: '0.05ubld',
      granteeAddress: 'agoric1y29jwd5qp8ag59tsqrud2w48fet9ukr8s52htt',
      recipientAddress: 'agoric1u72flahe45gfwx4w4sed0u0sgurdslqd0l62qh'
    },
    {
      chainName: 'Juno',
      chainId: 'juno-1',
      prefix: 'juno',
      coinType: '118',
      rpcUrl: 'https://juno-rpc.publicnode.com:443/9a353f27b9e92ea909491d7ae2102facbd105fb06ff969932dd19cb31d93d0a6',
      denom: 'ujuno',
      gasPrice: '0.5ujuno',
      granteeAddress: 'juno1s2lvh0kng42f0408dslc8h83t9gw9ldy4s6zs4',
      recipientAddress: 'juno156d85zkkvfjhuzlssxge4fegwdf7cfzd9wt766'
    },
    {
      chainName: 'Akash',
      chainId: 'akashnet-2',
      prefix: 'akash',
      coinType: '118',
      rpcUrl: 'https://akash-rpc.publicnode.com:443/9a353f27b9e92ea909491d7ae2102facbd105fb06ff969932dd19cb31d93d0a6',
      denom: 'uakt',
      gasPrice: '0.05uakt',
      granteeAddress: 'akash1s2lvh0kng42f0408dslc8h83t9gw9ldywe57wn',
      recipientAddress: 'akash156d85zkkvfjhuzlssxge4fegwdf7cfzd789zyu'
    },
    {
      chainName: 'Kava',
      chainId: 'kava_2222-10',
      prefix: 'kava',
      coinType: '459',
      rpcUrl: 'https://kava-rpc.publicnode.com:443/9a353f27b9e92ea909491d7ae2102facbd105fb06ff969932dd19cb31d93d0a6',
      denom: 'ukava',
      gasPrice: '0.127ukava',
      granteeAddress: 'kava1kmtug599lnfsx8ddudce8wts70p2fp9ddyzpu8',
      recipientAddress: 'kava1pmtuw4p664x0tuxh2rt4cjyqclfaxht5yjnsc8'
    },
    {
      chainName: 'Kujira',
      chainId: 'kaiyo-1',
      prefix: 'kujira',
      coinType: '118',
      rpcUrl: 'https://kujira-rpc.publicnode.com:443/9a353f27b9e92ea909491d7ae2102facbd105fb06ff969932dd19cb31d93d0a6',
      denom: 'ukuji',
      gasPrice: '0.5ukuji',
      granteeAddress: 'kujira1s2lvh0kng42f0408dslc8h83t9gw9ldyj2mp6r',
      recipientAddress: 'kujira156d85zkkvfjhuzlssxge4fegwdf7cfzdz52asv'
    },
    {
      chainName: 'Terra 2.0',
      chainId: 'phoenix-1',
      prefix: 'terra',
      coinType: '330',
      rpcUrl: 'https://terra-rpc.publicnode.com:443/9a353f27b9e92ea909491d7ae2102facbd105fb06ff969932dd19cb31d93d0a6',
      denom: 'uluna',
      gasPrice: '0.34uluna',
      granteeAddress: 'terra14xgxxf9rfrgn080p3r7vj57ufs9yv50tusvmh9',
      recipientAddress: 'terra1tgksf27w6lz5yf8wacu4j8y7mjq2g8gcnfj2vc'
    },
    {
      chainName: 'Chihuahua',
      chainId: 'chihuahua-1',
      prefix: 'chihuahua',
      coinType: '118',
      rpcUrl: 'https://chihuahua-rpc.publicnode.com:443/9a353f27b9e92ea909491d7ae2102facbd105fb06ff969932dd19cb31d93d0a6',
      denom: 'uhuahua',
      gasPrice: '0.34',
      granteeAddress: 'chihuahua1s2lvh0kng42f0408dslc8h83t9gw9ldyqh5hkt',
      recipientAddress: 'chihuahua1s2lvh0kng42f0408dslc8h83t9gw9ldyqh5hkt'
    },
    {
      chainName: 'Gravity Bridge',
      chainId: 'gravity-bridge-3',
      prefix: 'gravity',
      coinType: '118',
      rpcUrl: 'https://rpc.lavenderfive.com:443/gravitybridge',
      denom: 'ugraviton',
      gasPrice: '0.34',
      granteeAddress: 'gravity1s2lvh0kng42f0408dslc8h83t9gw9ldy8jtpjp',
      recipientAddress: 'gravity1s2lvh0kng42f0408dslc8h83t9gw9ldy8jtpjp'
    }
    // Add more networks here
    // Add more networks here
  ];
  
  export default networkConfigs;