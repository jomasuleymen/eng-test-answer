import { defineConfig } from '@kubb/core';
import { pluginOas } from '@kubb/plugin-oas';
import { pluginTs } from '@kubb/plugin-ts';
import { pluginClient } from '@kubb/plugin-client';
import { pluginReactQuery } from '@kubb/plugin-react-query';

export default defineConfig({
  root: '.',
  input: {
    path: 'http://localhost:3000/api-json',
  },
  output: {
    path: './src/api',
    clean: true,
  },
  plugins: [
    pluginOas({
      generators: []
    }),
    pluginTs({
      output: { path: './models.ts' },
    }),
    pluginClient({
      output: { path: './repositories' },
      importPath: '@lib/apiClient',
      clientType: 'function',
    }),
    pluginReactQuery({
      output: { path: './hooks' },
      client: {
        importPath: '@lib/apiClient',
      },
      mutation: {
        methods: ['post', 'put', 'delete', 'patch'],
      },
    }),
  ],
});
