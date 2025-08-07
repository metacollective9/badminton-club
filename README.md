# Sports Club Website Template

A modern, fully customizable website template for sports clubs, fitness centers, and community organizations. Easily manage your club's classes, events, team members, and site content with a user-friendly CMS (JSON or database-backed).

---

## Features

- **Dynamic Homepage:** Showcase upcoming classes, events, and club highlights.
- **Class Schedule:** Display and manage class times and details.
- **Events Management:** Add, edit, and feature club events with images and descriptions.
- **Team Section:** Highlight coaches, trainers, and staff with bios and photos.
- **About & Mission:** Share your club's mission, values, and programs.
- **Contact Section:** Customizable contact info, map, and inquiry form.
- **CMS-Driven:** All content is editable via an admin dashboard (choose JSON or database mode).
- **Branding:** Easily update your club's logo, site title, and colors from the admin panel.
- **Image Picker:** Search and select Unsplash images for any image field.
- **Icon Picker:** Choose icons for sections and team members from a searchable library.
- **Responsive Design:** Looks great on all devices.

---

## Project Structure

- `src/pages/` — Main pages of the site (homepage, events, login, admin dashboard, etc.)
- `src/pages/admin/` — Admin dashboard and content management sections
- `src/components/` — Reusable UI components (header, footer, hero slider, etc.)
- `src/config/` — Configuration files (e.g., storage mode)
- `src/lib/` — Utility libraries (e.g., Supabase client, JSON storage)
- `public/` — Static assets and redirects
- `supabase/migrations/` — SQL migrations for Supabase database setup

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/metacollective9/template.git
cd template
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment

Create a `.env` file in the project root and add the following variables:

```
VITE_PROJECT_NAME=yourclub
VITE_SUPABASE_URL=your-supabase-url (optional)
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key (optional)
VITE_STORAGE_MODE=json # or 'database' for Supabase mode
VITE_UNSPLASH_KEY = Unsplash Account KEY
VITE_UNSPLASH_SECRET = Unsplash Account Secret
```

- For local/demo mode, set `VITE_STORAGE_MODE=json` (default).
- For Supabase, provide your Supabase URL and anon key, and set `VITE_STORAGE_MODE=database`.
- Change `VITE_PROJECT_NAME` to personalize your JSON file names and storage.
- **Unsplash Integration:** No API key is required for basic Unsplash image search in the admin dashboard. If you wish to use your own Unsplash API key for higher rate limits or custom integration, add `VITE_UNSPLASH_ACCESS_KEY=your-unsplash-access-key` to your `.env` file.

### 4. Run the Development Server

```bash
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173) to view your site.

---

## Customization Guide

### Edit Content & Sections
- Log in to `/admin` to manage all site content: homepage, events, team, about, contact, and site settings.
- Add, remove, or reorder homepage sections via the CMS.
- All fallback/demo content can be replaced in the admin dashboard.

### Branding (Logo, Title, Colors)
- Go to **Site Settings** in the admin panel to update your club's logo (URL), site title, tagline, and brand colors.
- All colors use Tailwind CSS and can be customized in `src/index.css` if you want to go further.

### Images & Icons
- Use the built-in Unsplash image picker for any image field.
- Use the icon picker for sections and team members.
- **Unsplash Integration:** When editing or adding images in the admin dashboard, you can search Unsplash directly and select high-quality, royalty-free images for your club. No Unsplash API key is required for basic usage. Please respect Unsplash's [license and guidelines](https://unsplash.com/license).

---

## Admin User Setup (Supabase Mode Only)
If using Supabase, you must create an admin user to access the dashboard:

1. Go to your [Supabase dashboard](https://app.supabase.com/)
2. Navigate to **Authentication → Users**
3. Click **Add user** → **Create new user**
4. Enter your admin email and password
5. Click **Create user**
6. Log in at `/login` with these credentials

---

## Supabase Storage Bucket Setup (Supabase Mode Only)
If using Supabase, you must create a `content` storage bucket:

1. Go to your [Supabase dashboard](https://app.supabase.com/)
2. Navigate to **Storage** in the sidebar
3. Click **Create new bucket** and name it `content` (all lowercase)
4. Set the bucket to **Public** if you want files to be publicly accessible
5. After creating, go to the bucket's **Policies** tab
6. Add a policy to allow authenticated users to read and write files
7. [Supabase Storage Docs](https://supabase.com/docs/guides/storage)

---

## Switching Storage Modes & Data Migration
- You can switch between JSON and Supabase database modes at any time.
- Use the **Storage Mode Toggle** in the admin dashboard to migrate data from database to JSON.
- To switch modes:
  1. Change `VITE_STORAGE_MODE` in your `.env` file (`json` or `database`)
  2. Restart your dev server: `Ctrl+C` then `npm run dev`
  3. Use migration tools in the admin dashboard if needed

---

## Deployment

- Deploy to Vercel, Netlify, or any static hosting provider.
- For Supabase mode, set all environment variables in your deployment platform's dashboard.
- The app is a Vite/React SPA and can be deployed as a static site.
- For custom domains, follow your host's instructions.

---

## Troubleshooting & FAQ

**Q: The site is blank or not loading?**
- Check your `.env` file for missing or incorrect variables.
- Make sure you restarted the dev server after changes.

**Q: Supabase errors or missing content?**
- Ensure your Supabase URL and anon key are correct.
- Make sure the `content` storage bucket exists and has the right policies.
- Create an admin user in Supabase if you can't log in.

**Q: How do I reset all content to default/demo data?**
- Use the migration tools in the admin dashboard to re-initialize JSON storage with default data.

**Q: How do I change the site logo or colors?**
- Go to **Site Settings** in the admin dashboard.
- For advanced color changes, edit `src/index.css`.

**Q: Can I add new sections or pages?**
- Yes! Use the admin dashboard to add/hide homepage sections.
- For new custom pages, add files to `src/pages/` and update navigation in the admin panel.

---

## License

MIT License. Free for personal and commercial use. Attribution appreciated but not required.

---

## Credits

- Built with React, Tailwind CSS, and Supabase.
- Unsplash for image search integration. Images provided by Unsplash are free to use under the [Unsplash License](https://unsplash.com/license). Please consider crediting photographers when possible.
- Lucide for icon library.

---

## Support & Contributions

Feel free to open issues or pull requests to improve this template for all types of sports and community clubs!