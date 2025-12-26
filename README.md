# Industrial Pump Manufacturer Website

A complete, responsive website for an industrial pump manufacturer company, featuring a modern, professional design optimized for desktop, tablet, and mobile devices.

## 🚀 Features

- **Fully Responsive Design** - Works seamlessly on all device sizes
- **Modern UI/UX** - Clean, professional industrial aesthetic
- **SEO-Friendly** - Proper meta tags and semantic HTML structure
- **Fast Loading** - Optimized CSS and JavaScript
- **Accessibility** - ARIA labels and keyboard navigation support
- **Interactive Elements** - Mobile menu, filters, search functionality

## 📁 Project Structure

```
├── index.html          # Home page
├── about.html          # About Us page
├── products.html       # Products catalog page
├── blogs.html          # Blog listing page
├── contact.html        # Contact form page
├── styles.css          # Main stylesheet
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 📄 Pages Overview

### 1. Home Page (index.html)
- Hero section with company slogan
- Company overview
- Product categories preview (6 categories)
- Industry applications showcase
- Featured blog posts section
- Footer with links and social media

### 2. About Us (about.html)
- Mission and vision statements
- Manufacturing infrastructure details
- Global reach statistics
- Why choose us / strengths section

### 3. Products (products.html)
- Comprehensive product catalog (8+ pump types)
- Industry filter functionality
- Product specifications
- Call-to-action buttons for quotes and brochures

### 4. Blogs (blogs.html)
- Blog listing with featured images
- Search functionality
- Category filtering (Maintenance, Efficiency, Technology, etc.)
- Blog post previews with dates

### 5. Contact Us (contact.html)
- Contact form with validation
- Company contact information
- Business hours
- Map placeholder
- Social media links

## 🎨 Design Features

- **Color Scheme**: Professional blue/gray palette with orange accents
- **Typography**: Clean, readable sans-serif fonts
- **Layout**: Modern grid-based layouts with flexible components
- **Navigation**: Sticky header with mobile hamburger menu
- **Interactions**: Smooth hover effects and transitions

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid and Flexbox
- **JavaScript** - Vanilla JS for interactivity
- **Responsive Design** - Mobile-first approach

## 📱 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deployment Instructions

### Option 1: Static Hosting (Recommended for Quick Deployment)

#### GitHub Pages
1. Create a new repository on GitHub
2. Upload all files to the repository
3. Go to repository Settings → Pages
4. Select the main branch as source
5. Your site will be available at `https://yourusername.github.io/repository-name/`

#### Netlify
1. Sign up at [netlify.com](https://www.netlify.com)
2. Drag and drop the project folder to Netlify dashboard
3. Your site will be live immediately with a generated URL
4. Optionally, connect to a Git repository for automatic deployments

#### Vercel
1. Sign up at [vercel.com](https://vercel.com)
2. Install Vercel CLI: `npm i -g vercel`
3. Navigate to project directory
4. Run `vercel` and follow the prompts
5. Your site will be deployed and given a URL

### Option 2: Traditional Web Hosting

1. **FTP/SFTP Upload**:
   - Use an FTP client (FileZilla, Cyberduck, etc.)
   - Upload all files to your web server's `public_html` or `www` directory
   - Ensure file permissions are set correctly (644 for files, 755 for directories)

2. **cPanel File Manager**:
   - Log into your hosting control panel
   - Navigate to File Manager
   - Upload all files to the public directory
   - Ensure `index.html` is in the root directory

### Option 3: Server Deployment

#### Using a Web Server (Apache/Nginx)
- Place all files in the web server's document root
- Configure the server to serve index.html as the default page
- Ensure proper MIME types are set for CSS and JavaScript files

### Post-Deployment Checklist

- [ ] Test all pages on desktop and mobile devices
- [ ] Verify all links work correctly
- [ ] Test the contact form (update form action if using a backend)
- [ ] Replace placeholder images with actual product photos
- [ ] Update contact information and company details
- [ ] Configure Google Analytics (if desired)
- [ ] Set up Google Maps API key for map integration (contact page)
- [ ] Test SEO meta tags with a tool like Google Search Console
- [ ] Verify mobile menu functionality
- [ ] Check cross-browser compatibility

## 🔧 Customization

### Updating Content
- Edit HTML files directly to update text content
- Replace placeholder images in `src` attributes
- Update contact information in footer and contact page
- Modify product specifications in products.html

### Changing Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #003d82;    /* Main brand color */
    --secondary-color: #0066cc;  /* Accent color */
    --accent-color: #ff6600;     /* Highlight color */
}
```

### Adding Products
Add new product cards in `products.html` following the existing structure:
```html
<div class="product-item" data-industry="water,manufacturing">
    <!-- Product content -->
</div>
```

### Adding Blog Posts
Add new blog cards in `blogs.html`:
```html
<div class="blog-card" data-category="maintenance" data-title="Your Title">
    <!-- Blog content -->
</div>
```

## 📧 Contact Form Integration

The contact form currently uses client-side validation. To make it functional:

1. **Backend Integration**: Update the `handleSubmit` function in `script.js` to send data to your server
2. **Form Service**: Use services like:
   - Formspree
   - Netlify Forms
   - EmailJS
   - Custom backend API

Example with Formspree:
```javascript
fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
})
```

## 🗺️ Map Integration

To add a Google Map to the contact page:

1. Get a Google Maps API key from [Google Cloud Console](https://console.cloud.google.com)
2. Replace the map placeholder in `contact.html` with:
```html
<iframe 
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" 
    height="400" 
    style="border:0;" 
    allowfullscreen="" 
    loading="lazy">
</iframe>
```

## 🔍 SEO Optimization

The site includes:
- Semantic HTML5 elements
- Meta descriptions and keywords
- Proper heading hierarchy
- Alt attributes for images
- Descriptive link text

For additional SEO:
- Add structured data (JSON-LD)
- Create an XML sitemap
- Submit to Google Search Console
- Add Open Graph tags for social sharing

## 📝 License

This project is provided as-is for use in your industrial pump manufacturing business.

## 🤝 Support

For questions or customization needs, please contact your web development team.

---

**Built with ❤️ for the industrial pump manufacturing industry**

