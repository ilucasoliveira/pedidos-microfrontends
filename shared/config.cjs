const { NextFederationPlugin } = require('@module-federation/nextjs-mf');

module.exports = function configure(name, exposes = {}) {
  return {
    experimental: { cpus: 2 },
    webpack(config, { isServer }) {
      const folder = isServer ? 'ssr' : 'chunks';
      const remote = (app, origin) => app + '@' + origin + '/_next/static/' + folder + '/remoteEntry.js';
      config.plugins.push(new NextFederationPlugin({
        name,
        filename: 'static/chunks/remoteEntry.js',
        exposes,
        remotes: name === 'container' ? {
          cardapio: remote('cardapio', process.env.CARDAPIO_URL || 'http://localhost:3001'),
          pedido: remote('pedido', process.env.PEDIDO_URL || 'http://localhost:3002'),
        } : {},
      }));
      return config;
    },
  };
};
