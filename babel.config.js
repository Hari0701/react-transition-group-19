module.exports = (api) => {
  const esm = api.env('esm');
  return {
    presets: [
      ['@babel/preset-env', { modules: esm ? false : 'commonjs', targets: api.env('test') ? { node: 'current' } : 'defaults' }],
      '@babel/preset-react',
    ],
    // As react-transition-group does: `require('.../TransitionGroup')` returns the component
    plugins: esm ? [] : ['add-module-exports'],
  };
};
