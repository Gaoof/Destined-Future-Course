# Blank HU‑Style Website Template

This repository contains a **static website template** inspired by the layout of Hustlers University. It includes:

* A sticky navigation bar with anchors (`Philosophy`, `Education`, `Act Now`) and a `Login` link.
* A hero section with call‑to‑action buttons.
* Multiple content sections (`Philosophy`, `Education`, `What Awaits You`, `Members/Mentors`, `Reviews`, `FAQ`, `CTA`), all with **blank text and image placeholders**.
* A footer with links to download, legal pages (terms, privacy), about and contact.
* Pop‑up modals for join/signup, promo video, download app, terms & conditions, privacy policy, about, contact, individual reviews and course details, reset password and a live chat placeholder.
* A separate `login.html` page with a blank login form and sign‑up prompt.

Everything is intentionally left blank—images, descriptions and titles—so you can customize it for your own brand. The site uses plain HTML, CSS and a little JavaScript (no frameworks), making it easy to edit without advanced tooling.

## Getting Started

1. **Clone this repository**:

   ```bash
   git clone https://github.com/yourname/yourrepo.git
   cd yourrepo/hu-blank-site
   ```

2. **Preview locally**:

   You can open `index.html` directly in your browser. Alternatively, use a simple HTTP server to avoid some browser security restrictions:

   ```bash
   python3 -m http.server 8080
   # then visit http://localhost:8080 in your browser
   ```

3. **Edit content**:

   * **Images:** Every `<div class="placeholder"></div>` represents an image. Replace it with your own `<img>` tag:

     ```html
     <div class="placeholder"></div>
     <!-- becomes -->
     <img src="/path/to/your-image.jpg" alt="Describe the image" class="your-image-class" />
     ```

     Feel free to adjust dimensions in `style.css` or add your own classes.

   * **Titles and text:** Replace blank headings (`&nbsp;`) and paragraphs with your content. Search for `<h1>`, `<h2>`, `<h3>` and `<p>` tags.

   * **Buttons:** The join and video buttons are wired to modals. You can change their labels or remove them entirely.

   * **Sections:** Duplicate or remove feature cards, review cards or FAQ items as needed. Make sure to update the corresponding modal IDs (e.g., `data-modal="feature-7"` should match `id="modal-feature-7"`).

   * **Pop‑ups:** Each pop‑up resides near the bottom of `index.html`. Add your own content within `<p class="placeholder-text"></p>` or replace the entire `<div class="placeholder">` with custom markup.

   * **Login page:** Update `login.html` to match your authentication system. The form is not functional—connect it to your backend or use a third‑party provider (e.g., Firebase, Auth0).

4. **Customize the design**:

   * **Colors and fonts:** Modify the variables and rules in `style.css`. For example, change `.primary-btn` background color, or adjust spacing.

   * **Layout:** The template uses basic CSS Grid and Flexbox. Add or remove grid columns by changing the `.grid.two-column` and `.grid.three-column` definitions.

   * **Animations:** The placeholder stripes are animated using `@keyframes placeholder-stripes`. Feel free to replace or remove this effect.

5. **Deploying**:

   You can host this static site on GitHub Pages:

   1. Create a new repository on GitHub and push the contents of this folder.
   2. Go to **Settings → Pages** and choose the branch (`main`) and root folder (`/` or `/hu-blank-site` if using a subdirectory). Save.
   3. GitHub will provide a public URL (e.g., `https://yourname.github.io/yourrepo/`) where your site will be hosted.

   If you prefer to use a custom domain or another hosting provider (Vercel, Netlify, Cloudflare Pages), upload the same files and follow their deployment instructions.

## Customization Tips

* Use the `data-modal="..."` attributes to link cards and review items to specific modals. Ensure the `id` of the modal matches the data attribute.
* Add additional courses, reviews or FAQs by duplicating existing markup. Remember to create corresponding modals if you want them to open in a pop‑up.
* To integrate a real chat system, replace the contents of the **Live Chat Modal** (`#modal-chat`) with the script snippet from your provider.
* The login page includes a stub for password reset. You can connect this to your authentication service or remove it if unnecessary.

## License

This template is provided for demonstration and educational purposes. You are free to use, modify and distribute it, but no warranties are provided.