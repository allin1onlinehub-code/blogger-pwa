
import { defineConfig } from '@/types/config';

export default defineConfig({
  manifest: {
    id: '/',
    name: 'ALL IN 1 NEWS',
    short_name: 'ALL IN 1 NEWS',
    description: 'ALL IN 1 NEWS - Latest Hindi, Gujarati and English News',
    dir: 'auto',
    lang: 'hi-IN',
    background_color: '#ffffff',
    theme_color: '#d71920',
    display: 'standalone',
    orientation: 'natural',
    scope: '/',
    start_url: '/?utm_source=homescreen',
    prefer_related_applications: false,
  },

  pwa: {
    logs: true,
  },

  oneSignal: {
    enabled: false,
    appId: '********-****-****-****-************',
    allowLocalhostAsSecureOrigin: true,
  },

  origin: 'https://allin1newslive.blogspot.com',
});
