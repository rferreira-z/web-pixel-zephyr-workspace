import { ModuleFederationConfig } from '@nx/module-federation';
const shared = (lib: string, cfg: any) => {
  const libs: Record<string, unknown> = {
    react: { singleton: true, requiredVersion: false },
    'react-dom': { singleton: true, requiredVersion: false },
    'react-router-dom': { singleton: true, requiredVersion: false },
  };
  return libs[lib] || cfg;
};

const config: ModuleFederationConfig = {
  name: 'statics',
  exposes: {
    './Module': './src/remote-entry.ts',
  },
  remotes: ['pixels'],
  shared
};

/**
 * Nx requires a default export of the config to allow correct resolution of the module federation graph.
 **/
export default config;
