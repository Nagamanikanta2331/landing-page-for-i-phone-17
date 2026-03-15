/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: {
    appIsrStatus: false, // removes the "Static Route" indicator
    buildActivity: false, // removes the "Compiling" indicator
  },
};

export default nextConfig;
