import type {NextConfig} from 'next';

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
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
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
        hostname: 'sp-ao.shortpixel.ai', // Added this domain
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
        hostname: 'i.ytimg.com', // Added YouTube image domain
        port: '',
        pathname: '/**',
      },
       {
        protocol: 'https',
        hostname: 'static.toiimg.com', // Added Times of India image domain
        port: '',
        pathname: '/**',
      },
      { // Added for the new news items
        protocol: 'https',
        hostname: 'timesofindia.indiatimes.com',
        port: '',
        pathname: '/**',
      },
      { // Added for the new news items
        protocol: 'https',
        hostname: 'www.daijiworld.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
