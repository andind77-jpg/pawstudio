# PAW STUDIO

## 1. Preview on your computer
Unzip, then double-click index.html. (The contact form only works on Netlify.)

## 2. Upload to GitHub
1. Open your repository. If it already holds another site, stop and use a new repository so nothing gets overwritten.
2. Click Add file > Upload files.
3. Open the unzipped paw-studio folder and drag its CONTENTS (not the folder) into the page. index.html must be at the top level.
4. Click Commit changes.

## 3. Deploy on Netlify
1. In Netlify: Add new project (or site) > Import an existing project > GitHub, then pick the repository.
2. Leave the build command empty, set publish directory to "." and click Deploy.
3. For the contact form: enable Forms (form detection) in the project's Forms page, redeploy, then send a test message.

## 4. Connect pawstudio.store
1. In Netlify: Domain management > Add a domain > pawstudio.store.
2. At your domain registrar, add exactly the DNS records Netlify shows.
3. Wait (up to a day or so). HTTPS is set up automatically.

## 5. Edit products
Change names, prices, colors and descriptions in js/products.js. For real photos, save compressed WebP files (about 800x1000) in images/ and add image:'images/name.webp' to the product.
Each commit to GitHub redeploys the site.

## 6. Before taking payments
- Replace sample products, illustrations and descriptions with real supplier details and a size chart.
- Use only photos you have permission to use.
- Confirm delivery times and return policy with your supplier; add Privacy Policy and Terms pages.
- Add PayPal through a Netlify Function (see the note in js/app.js). Keep the secret key in Netlify environment variables, never in GitHub.
