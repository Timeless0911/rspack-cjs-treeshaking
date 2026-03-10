import { defineConfig } from '@rspack/cli';

const targets = ['node 20'];

export default defineConfig({
  entry: {
    index: './src/index.ts',
  },
  resolve: {
    extensions: ['...', '.ts'],
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: [
          {
            loader: 'builtin:swc-loader',
            options: {
              jsc: {
                parser: {
                  syntax: 'typescript',
                },
              },
              env: { targets },
            },
          },
        ],
      },
    ],
  },
  optimization: {
    minimize: false,
  },
  target: 'node',
});
