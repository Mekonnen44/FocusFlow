module.exports = {
  async rewrites() {
    return [
      {
        source: '/sessions/:path*',
        destination: 'http://localhost:3000/sessions/:path*' // Proxy to Backend
      }
    ];
  },
};