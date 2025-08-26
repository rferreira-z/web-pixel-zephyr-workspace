// import { NxAppRspackPlugin } from '@nx/rspack/app-plugin.js';
// import { NxReactRspackPlugin } from '@nx/rspack/react-plugin.js';
// import {
//   NxModuleFederationPlugin,
//   NxModuleFederationDevServerPlugin,
// } from '@nx/module-federation/rspack.js';
// import { join } from 'path';
// import config from './module-federation.config';

// export default {
//   output: {
//     path: join(__dirname, 'dist'),
//     publicPath: 'auto',
//     crossOriginLoading: 'anonymous',
//   },
//   devServer: {
//     port: 4202,
//     allowedHosts: 'all',
//     headers: { 'Access-Control-Allow-Origin': '' },
//     historyApiFallback: { index: '/index.html', disableDotRule: true },
//   },
//   plugins: [
//     new NxAppRspackPlugin({
//       main: './src/main.ts', // ensure this file exists
//       index: './src/index.html',
//       tsConfig: './tsconfig.app.json',
//       styles: ['./src/styles.css'], // adjust list as needed
//       assets: [{ input: './src/assets', glob: '**/*', output: 'assets' }],
//       target: 'web',
//     }),
//     new NxReactRspackPlugin(),
//     new NxModuleFederationPlugin({ config }),
//     new NxModuleFederationDevServerPlugin({ config }),
//   ],
// };

import { join } from 'path';
import config from './module-federation.config';
import { NxAppRspackPlugin } from '@nx/rspack/app-plugin.js';
import { NxReactRspackPlugin } from '@nx/rspack/react-plugin.js';
import {
  NxModuleFederationPlugin,
  NxModuleFederationDevServerPlugin,
} from '@nx/module-federation/rspack.js'; // keep actual imports you had

export default {
  cache: false,
  output: {
    path: join(__dirname, 'dist'),
    publicPath: 'auto',
    crossOriginLoading: 'anonymous',
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
    alias: {
      '@pixels': join(__dirname, './src'),
    },
  },
  devServer: {
    port: 4202,
    allowedHosts: 'all',
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      Pragma: 'no-cache',
      Expires: '0',
    },
    historyApiFallback: { index: '/index.html', disableDotRule: true },
  },
  plugins: [
    new NxAppRspackPlugin({
      main: './src/main.ts',
      index: './src/index.html',
      tsConfig: './tsconfig.app.json',
      styles: ['./src/styles.css'],
      assets: [{ input: './src/assets', glob: '**/*', output: 'assets' }],
      target: 'web',
    }),
    new NxReactRspackPlugin(),
    new NxModuleFederationPlugin({ config }),
    new NxModuleFederationDevServerPlugin({ config }),
  ],
};
