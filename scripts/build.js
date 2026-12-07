// Types, and one folder per module so that `react-transition-group-19/CSSTransition` works
const fs = require('fs');

const modules = ['CSSTransition', 'ReplaceTransition', 'SwitchTransition', 'Transition', 'TransitionGroup', 'TransitionGroupContext', 'config'];

fs.writeFileSync('dist/index.d.ts', "export * from 'react-transition-group';\n");
for (const name of modules) {
  const from = `'react-transition-group/${name}'`;
  fs.mkdirSync(name, { recursive: true });
  fs.writeFileSync(`${name}/index.d.ts`, `export * from ${from};\nexport { default } from ${from};\n`);
  fs.writeFileSync(
    `${name}/package.json`,
    JSON.stringify({ main: `../dist/cjs/${name}.js`, module: `../dist/esm/${name}.js`, types: 'index.d.ts' }, null, 2) + '\n'
  );
}
