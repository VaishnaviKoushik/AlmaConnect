import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.svnit.ac.in',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'svnit.ac.in',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.google.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'sp-ao.shortpixel.ai',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'mite.ac.in',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.ibb.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.iitr.ac.in',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.google.com',
        port: '',
        pathname: '/imgres/**',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'static.toiimg.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'timesofindia.indiatimes.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.daijiworld.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos', // Added picsum.photos hostname
        port: '',
        pathname: '/**',
      },
            {
        protocol: 'https',
        hostname: 'lookaside.instagram.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lookaside.fbsbx.com', // Added lookaside.fbsbx.com hostname
        port: '',
        pathname: '/**',
      },
            {
        protocol: 'https',
        hostname: 'timesofindia.indiatimes.com',
        port: '',
        pathname: '/thumb/**',
      },
      {
        protocol: 'https',
        hostname: 'akpsi.org', // Added akpsi.org hostname
        port: '',
        pathname: '/**',
      },
       {
        protocol: 'https',
        hostname: 'mentoringuniversity.com', // Added mentoringuniversity.com hostname
        port: '',
        pathname: '/**',
      },
       {
        protocol: 'https',
        hostname: 'trafft.com', // Added trafft.com hostname
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.advancingnortheast.in', // Added advancingnortheast.in hostname
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn5.vectorstock.com', // Added cdn5.vectorstock.com hostname
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.forumcomm.com', // Added cdn.forumcomm.com hostname
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.cigi.org', // Added www.cigi.org hostname
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'pacewisdom.com', // Added pacewisdom.com hostname
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.accelerlabsolutions.com', // Added www.accelerlabsolutions.com hostname
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'static-asset.inc42.com', // Added static-asset.inc42.com hostname
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'yt3.googleusercontent.com', // Added yt3.googleusercontent.com hostname
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'media.licdn.com', // Added media.licdn.com hostname
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co', // Added placehold.co hostname
        port: '',
        pathname: '/**',
      }
    ],
  },
};

export default nextConfig;

    


