# Video Editing Portfolio Website

A modern, cinematic portfolio website designed exclusively for video editing services. This website features a stunning dark theme with gradient accents, smooth animations, and a focus on showcasing your video editing work.

## Features

- **Modern Cinematic Design**: Dark theme with purple/blue gradient accents
- **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices
- **Smooth Animations**: Scroll-triggered animations and transitions
- **Video Showcase**: Dedicated sections for main portfolio video and sample edits
- **Service Highlights**: Showcase your expertise in various editing styles
- **Skills Display**: Animated progress bars for your technical skills
- **Contact Form**: Easy-to-use contact form for client inquiries
- **Performance Optimized**: Fast loading and smooth scrolling

## Sections

1. **Hero Section**: Eye-catching introduction with call-to-action buttons
2. **About Section**: Personal introduction with statistics
3. **Portfolio Video**: Main featured video showcase
4. **Sample Edits**: Grid of sample work across different styles
5. **Services**: Detailed service offerings
6. **Skills**: Technical expertise with animated progress bars
7. **Contact**: Contact information and inquiry form

## Customization

### Adding Your Videos

1. **Main Portfolio Video**: 
   - Replace the `.video-placeholder` div in the portfolio section with your actual video embed
   - You can use YouTube, Vimeo, or direct video embed

2. **Sample Edits**:
   - Replace the `.sample-thumbnail` divs with your video thumbnails
   - Add click handlers to open videos in a modal or link to external pages

### Updating Content

1. **Personal Information**:
   - Update the hero section with your name and tagline
   - Modify the about section with your personal story
   - Update contact information (email, phone, location)

2. **Statistics**:
   - Edit the numbers in `.about-stats` section
   - The counter animation will automatically work

3. **Skills**:
   - Update skill names and percentages in the skills section
   - Progress bars will animate on scroll

4. **Services**:
   - Customize service cards with your specific offerings
   - Update icons and descriptions

### Styling

The color scheme can be customized in `styles.css` by modifying the CSS variables in the `:root` selector:

```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    --accent-color: #ec4899;
    /* ... more variables */
}
```

## Video Integration Examples

### YouTube Embed
```html
<iframe 
    width="100%" 
    height="100%" 
    src="https://www.youtube.com/embed/YOUR_VIDEO_ID" 
    frameborder="0" 
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
    allowfullscreen>
</iframe>
```

### Vimeo Embed
```html
<iframe 
    src="https://player.vimeo.com/video/YOUR_VIDEO_ID" 
    width="100%" 
    height="100%" 
    frameborder="0" 
    allow="autoplay; fullscreen; picture-in-picture" 
    allowfullscreen>
</iframe>
```

### Direct Video
```html
<video 
    width="100%" 
    height="100%" 
    controls 
    autoplay 
    muted 
    loop>
    <source src="your-video.mp4" type="video/mp4">
</video>
```

## Contact Form

The contact form is currently set up with client-side validation. To make it functional:

1. **Backend Integration**: Connect to a service like:
   - Formspree
   - EmailJS
   - Your own backend API

2. **Example with EmailJS** (add to script.js):
```javascript
emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', contactForm)
    .then(() => {
        // Success message
    }, (error) => {
        // Error handling
    });
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

1. Optimize your video files before embedding
2. Use lazy loading for images and videos
3. Compress images used as thumbnails
4. Consider using a CDN for assets

## License

This portfolio template is free to use and modify for your personal or commercial projects.

## Credits

- Fonts: Google Fonts (Poppins, Playfair Display)
- Design Inspiration: Modern portfolio websites
- Icons: Custom SVG icons

---

**Note**: Remember to replace all placeholder content with your actual information, videos, and images before publishing your portfolio.

