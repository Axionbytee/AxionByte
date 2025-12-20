import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
 
  base: "/AxionByte/", 
  
  root: '.',
  build: {
    outDir: 'dist',
  },
});


