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
  name: 'pixels',
  // filename: 'remoteEntry.js',
  exposes: {
    './Module': './src/app/app.tsx', // adjust if different
    './PixelArt': './src/app/components/PixelArt/index.tsx', // adjust if different
  },
  shared,
};

export default config;
