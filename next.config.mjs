/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
   images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "ugiibwvynhixlceaknll.supabase.co",
      },
    ],
  },
  allowedDevOrigins: [
    'https://www.gyanmaster.com',
    'https://gyanmaster.com/',
    'https://gyanmaster.com',
    'https://api.clerk.com',
    'https://clerk.gyanmaster.com',
    'https://clerk.gyanmaster.com/.well-known/jwks.json',
   
  ],
};

export default nextConfig;
