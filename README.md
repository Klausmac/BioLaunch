# BioLaunch — Self-Hosted Link-in-Bio Builder

BioLaunch is a premium, lightweight, local web application that allows you to design, customize, and export your own personal "Linktree-like" landing pages to host directly under your own domain name. By hosting your link collection page yourself, you resolve the search rankings (SEO) degradation, limited custom branding, and expensive data tracking features associated with Linktree.

## 🚀 Key Advantages Over Linktree

1. **SEO Traffic Redirection:** When visitors click your bio link, they land directly on your domain (e.g., `yourdomain.com/links`). This tells search crawlers that your website is active and receiving high engagement, improving your overall search rank.
2. **First-Party Analytics & Tracking:** You can embed your Meta Pixel, Google Analytics, or TikTok tracking script directly on your page for free. You don't have to pay a recurring monthly fee to track clicks or retarget your social media visitors.
3. **100% Brand Control:** Choose from pre-configured theme templates (Frosted Glassmorphism, Cyberpunk Neon, Aurora Borealis, Minimalist) or customize color hexes, border styles, and backdrop-blurs directly.
4. **Email Signup Integration:** Build your email list without sending users to a third-party portal. Since you host the code, you can easily embed forms from Mailchimp, ConvertKit, or ActiveCampaign.

---

## 🛠️ How to Use BioLaunch Locally

No installation or node modules are required. The builder runs entirely on vanilla client-side technologies.

### Step 1: Open the Application
You can launch the builder locally using one of the following methods:
* **Option A:** Double-click the `index.html` file in your filesystem to open it directly in any web browser.
* **Option B:** Run a lightweight local HTTP server inside this directory:
  ```powershell
  # Python 3
  python -m http.server 8000
  
  # Node.js (if installed)
  npx serve
  ```
  Then navigate to `http://localhost:8000` or the port provided.

### Step 2: Customize Your Bio Page
* **Page Editor:** Set your display avatar photo URL, profile title name, and short bio description. Add, edit, delete, or change the rendering order of your buttons.
* **Themes & Styling:** Switch between pre-configured styling templates or customize background gradient stops, buttons colors, and corner radius variables.
* **SEO Metadata:** Set up page meta titles and description blocks to make your link-in-bio page easily crawlable by Google search crawlers.

### Step 3: Export and Host
1. Click the **Export Single-File Page** button at the top-right corner of the dashboard.
2. Review the preview and click **Download index.html**.
3. Upload this generated file to your preferred hosting provider:
   * **Custom Domain Server:** Drop `index.html` into a subdirectory on your server (e.g., `/links/index.html` or `/bio/index.html` via FTP).
   * **GitHub Pages (Free):** Create a repository, upload your exported file as `index.html` in the root, and turn on GitHub Pages in repository settings.
   * **Vercel or Netlify (Free):** Drag and drop your file into their deploy console dashboard.

---

## 📁 Project Structure

* [index.html](file:///C:/Users/sangit/.gemini/antigravity/scratch/link-in-bio-builder/index.html) - Application builder layouts and modal triggers.
* [styles.css](file:///C:/Users/sangit/.gemini/antigravity/scratch/link-in-bio-builder/styles.css) - Dashboard stylesheets and responsive phone view frame.
* [app.js](file:///C:/Users/sangit/.gemini/antigravity/scratch/link-in-bio-builder/app.js) - LocalStorage states, rendering loops, and HTML export compilers.
