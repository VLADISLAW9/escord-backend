import { eslint } from '@siberiacancode/eslint';

export default eslint(
  {
    typescript: true
  },
  {
    rules: {
      'node/prefer-global/process': 'off',
      'node/no-path-concat': 'off',
      'ts/consistent-type-imports': 'off'
    }
  },
  {
    name: 'escord-backend/ignores',
    ignores: ['node_modules', 'public', 'dist', '*.json', '**/.husky']
  }
);
