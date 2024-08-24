const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = {
  reactStrictMode: true,
  // Ignore ESLint during build process
  eslint: {
    ignoreDuringBuilds: true,
  },

  async rewrites() {
    return [
      {
        source: '/api/authenticate',
        destination: 'https://api.sandbox.co.in/authenticate',
      },
      {
        source: '/api/sendOtp',
        destination: 'https://api.sandbox.co.in/kyc/aadhaar/okyc/otp',
      },
      {
        source: '/api/verifyOtp',
        destination: 'https://api.sandbox.co.in/kyc/aadhaar/okyc/otp/verify',
      },
      {
        source: '/api/upi/:upiID',
        destination: 'https://api.sandbox.co.in/bank/upi/:upiID',
      }
    ];
  },
  webpack: (config, { dev, isServer }) => {
    if (dev && !isServer) {
      config.devServer = {
        ...config.devServer,
        before: (app) => {
          app.use(
            '/api/authenticate',
            createProxyMiddleware({
              target: 'https://api.sandbox.co.in',
              changeOrigin: true,
              pathRewrite: {
                '^/api/authenticate': '/authenticate',
              },
            })
          );
          app.use(
            '/api/sendOtp',
            createProxyMiddleware({
              target: 'https://api.sandbox.co.in',
              changeOrigin: true,
              pathRewrite: {
                '^/api/sendOtp': '/kyc/aadhaar/okyc/otp',
              },
            })
          );
          app.use(
            '/api/verifyOtp',
            createProxyMiddleware({
              target: 'https://api.sandbox.co.in',
              changeOrigin: true,
              pathRewrite: {
                '^/api/verifyOtp': '/kyc/aadhaar/okyc/otp/verify',
              },
            })
          );
         //proxy  for this bank/api
          app.use(
            '/api/upi/:upiID',
            createProxyMiddleware({
              target: 'https://api.sandbox.co.in',
              changeOrigin: true,
              pathRewrite: {
                '^/api/upi': '/bank/upi',
              },
            })
          );

        },
      };
    }
    return config;
  },
};
