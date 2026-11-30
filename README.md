# Last Minute Truck & Trailer Parts

React + Vite + Tailwind CSS v4 + React Router.

    npm install
    npm run dev      # local preview
    npm run build    # production build in dist/

- Brand colors and fonts: `src/index.css` (`@theme`)
- Business info, categories, products: `src/data.js` (the products there are samples: replace them with your real inventory)
- Pages: `src/pages/` (Home, Category, Product, Search)
- To add a photo to a product, put the file in `public/parts/` and set `image: "/parts/name.jpg"`, then swap the placeholder block in `ProductCard.jsx` and `Product.jsx` for an `<img>`.

## Photos
1. Run `npm run photos` to download a starter set of free Unsplash truck photos into `public/images/`.
   If a download fails, open the link printed in the terminal, click Download, and save it with the file name shown.
2. Any file named `public/images/<category-slug>.jpg` (for example `headlights.jpg`, `radiators.jpg`, `axles.jpg`, `transmission.jpg`, `truck-bunks.jpg`, `custom-hydraulic-hoses.jpg`) is used automatically for every product in that category.
   Find photos at https://unsplash.com or https://www.pexels.com (check each photo's license).
3. For one product, set `image: "/images/name.jpg"` on it in `src/data.js`.
4. If a file is missing, the site shows its own truck illustration.
Run `npm install` after unzipping.
