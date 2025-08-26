import { ModuleFederationConfig } from '@nx/module-federation';

const shared = (libraryName: string, sharedConfig: any) => {
  const sharedLibraries: Record<string, unknown> = {
    react: { singleton: true, requiredVersion: false },
    'react-dom': { singleton: true, requiredVersion: false },
    'react-router-dom': { singleton: true, requiredVersion: false },
  };
  return sharedLibraries[libraryName] || sharedConfig;
};

const config: ModuleFederationConfig = {
  name: 'shell',
  remotes: ['pixels', 'statics', 'transactions'], // or [['pixels','http://localhost:4202/remoteEntry.js']]
  shared,
};

export default config;