import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    // Ensure the base path is correct when deploying to GitHub Pages subpath
    base: '/armoury-group-category-page-new-layout/',
});
