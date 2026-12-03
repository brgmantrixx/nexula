const { spawnSync } = require('node:child_process');

// Standalone Vercel deployments must not inherit the App Builder preview flag,
// which deliberately writes to out/preview instead of the Vercel output folder.
const env = { ...process.env, NEXT_PUBLIC_APP_BUILD: 'false' };
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const result = spawnSync(npm, ['run', 'build:rsbuild'], {
  env,
  stdio: 'inherit',
});

if (result.error) {
  console.error('Unable to start the Vercel production build.');
  process.exitCode = 1;
} else {
  process.exitCode = result.status ?? 1;
}
