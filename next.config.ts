// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
 
// };

// export default nextConfig;


/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/meetings",
        destination: "https://cal.com/ranaharisiqbal/15min",
        permanent: false, // use true if you never plan to change it
      },
    ];
  },
};

module.exports = nextConfig;
