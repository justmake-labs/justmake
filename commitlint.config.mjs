export default {
  extends: ['@commitlint/config-conventional'],
  plugins: [
    {
      rules: {
        'no-emoji': ({ raw }) => [
          !/\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20e3/u.test(raw),
          'commit messages must not contain emoji',
        ],
      },
    },
  ],
  rules: {
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'refactor', 'perf', 'docs', 'test', 'build', 'ci', 'chore', 'revert'],
    ],
    'subject-case': [2, 'always', 'lower-case'],
    'subject-full-stop': [2, 'never', '.'],
    'header-max-length': [2, 'always', 72],
    'no-emoji': [2, 'always'],
  },
}
