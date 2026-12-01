const { defineConfig } = require('@vscode/test-cli')

module.exports = defineConfig([
  {
    label: 'suite',
    files: 'out/test/suite/**/*.test.js',
    launchArgs: ['--disable-extensions'],
    mocha: {
      ui: 'tdd',
      timeout: 5000,
    },
  },
  {
    label: 'untitled-suite',
    files: 'out/test/untitled-suite/**/*.test.js',
    workspaceFolder: './out/test/untitled-suite/fixtures/untitled',
    launchArgs: ['--disable-extensions', '--profile-temp'],
    mocha: {
      ui: 'tdd',
      timeout: 5000,
    },
  },
])
