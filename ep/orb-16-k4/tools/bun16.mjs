import {createRequire} from 'module'; const require=createRequire('/home/user/orbis-render/package.json');
await require('@remotion/bundler').bundle({entryPoint:'/home/user/orbis-render/src/index.ts',rootDir:'/home/user/orbis-render',outDir:'/tmp/w/bun16'}); process.exit(0)
