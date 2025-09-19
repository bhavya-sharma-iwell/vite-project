import { defineConfig, loadEnv, type UserConfig } from 'vite'; // 1. Import UserConfig
import react from '@vitejs/plugin-react-swc';
import tailwindcss from '@tailwindcss/vite'
import path from "path"

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  // 2. Define the type of the config object here
  const config: UserConfig = {
    plugins: [react(),   tailwindcss(),],
    base: '/crm/',
     resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  };

  if (mode === 'development') {
    config.server = {
      port: 5173,
      allowedHosts: env.VITE_ALLOWED_HOSTS.split(','),
      hmr: true
    };
  }

  return config;
});