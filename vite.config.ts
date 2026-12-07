import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function getHtmlInputs() {
  const inputs: Record<string, string> = {
    main: path.resolve(__dirname, 'index.html'),
    about: path.resolve(__dirname, 'about-us.html'),
    products: path.resolve(__dirname, 'products.html'),
    manufacturing: path.resolve(__dirname, 'manufacturing.html'),
    locations: path.resolve(__dirname, 'locations.html'),
    industries: path.resolve(__dirname, 'industries.html'),
    blog: path.resolve(__dirname, 'blog.html'),
    contact: path.resolve(__dirname, 'contact-us.html'),
    privacy: path.resolve(__dirname, 'privacy-policy.html'),
    terms: path.resolve(__dirname, 'terms-and-conditions.html'),
  };

  for (const folder of ['products', 'blog', 'locations', 'manufacturers', 'industries', 'supply']) {
    const dir = path.resolve(__dirname, folder);
    if (fs.existsSync(dir)) {
      for (const file of fs.readdirSync(dir)) {
        if (file.endsWith('.html')) {
          inputs[`${folder}/${file.replace(/\.html$/, '')}`] = path.join(dir, file);
        }
      }
    }
  }
  return inputs;
}

export default defineConfig(() => {
  return {
    base: './',
    build: {
      rollupOptions: {
        input: getHtmlInputs(),
      },
    },
    plugins: [
      {
        name: 'copy-static-site-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) return;

          for (const dirName of ['css', 'js', 'assets']) {
            const srcDir = path.resolve(__dirname, dirName);
            const destDir = path.resolve(distDir, dirName);
            if (fs.existsSync(srcDir)) {
              fs.cpSync(srcDir, destDir, {recursive: true, force: true});
            }
          }

          for (const fileName of [
            'Elegant-Scaffoldings-Product-Catalogue.pdf',
            'CNAME',
            'robots.txt',
            'sitemap.xml',
          ]) {
            const srcFile = path.resolve(__dirname, fileName);
            const destFile = path.resolve(distDir, fileName);
            if (fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, destFile);
            }
          }
        },
      },
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
