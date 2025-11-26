# Metamaitreya Landing Page TODO

## Core Features
- [x] Home page with hero section and motto "Building the Future Through Creativity"
- [x] Navigation menu with links to all 5 divisions
- [x] Euro Rack division section (synthesizer modules for electronic music)
- [x] Herbal Essences division section (handmade perfumes and herbal medicines)
- [x] Gate division section (visual media, publishing, streaming, music)
- [x] Vestments division section (ergonomic tactical clothing with concealed carry)
- [x] Circle Gate division section (wellness events and music festivals)
- [x] Contact form with email functionality
- [x] Responsive design for mobile and desktop
- [x] Professional visual design with consistent branding

## Technical Implementation
- [x] Database schema for contact form submissions
- [x] tRPC procedure for sending contact emails
- [x] Email integration for form submissions
- [x] Form validation and error handling
- [x] Success/error feedback for contact form


## New Requirements - Full Viewport Navigation
- [x] Convert layout to full-viewport sections (no scrolling)
- [x] Add navigation buttons to move between sections
- [x] Implement keyboard navigation (arrow keys)
- [x] Add visual indicators showing current section
- [x] Ensure each section fits exactly in viewport
- [x] Smooth transitions between sections
- [x] Mobile-responsive full-viewport design

## Navigation Icon Enhancements
- [x] Replace first navigation dot with home icon
- [x] Replace last navigation dot (contact) with mail icon
- [x] Make logo and brand name clickable to return to home section
- [x] Generate/add Maitreya spiritual-inspired icon as logo
- [x] Update APP_LOGO constant with new spiritual icon

## Background Image Implementation
- [x] Copy music studio background image to public folder
- [x] Add background image to hero section
- [x] Implement dark overlay for text readability
- [x] Add backdrop blur effects where needed
- [x] Ensure all text remains visible and readable
- [x] Test contrast ratios for accessibility

## Dark Theme and Global Background
- [x] Switch theme to dark mode in App.tsx
- [x] Apply background image to all sections
- [x] Add dark overlays to all sections for readability
- [x] Ensure all text is visible with proper contrast
- [x] Update card backgrounds for dark theme
- [x] Test all sections for readability

## iOS-Style Glassmorphism Design
- [x] Update primary color to premium minimal palette (silver/platinum)
- [x] Apply glassmorphism to all buttons and cards
- [x] Add smooth gradients with subtle color shifts
- [x] Implement god rays / light beam effects
- [x] Add backdrop blur and transparency to UI elements
- [x] Update button styles with iOS-like feel
- [x] Add subtle shadows and highlights for depth
- [x] Ensure premium, minimal aesthetic throughout

## Button Text Visibility Fix
- [x] Fix "Explore Our Divisions" button text contrast
- [x] Ensure all button text is clearly visible
- [x] Update button text colors for better readability

## SMTP Email Implementation
- [x] Install nodemailer package for SMTP
- [x] Configure Gmail SMTP settings (smtp.gmail.com, port 465, SSL)
- [x] Set up email credentials as environment variables
- [x] Send contact form to industrialhippie@gmail.com
- [x] Send confirmation email to visitor's email address
- [x] Test email sending functionality

## Division Naming Update
- [x] Add "Gate" suffix to all division names for consistent branding
- [x] Update Euro Rack to include Gate
- [x] Update Herbal Essences to include Gate
- [x] Update Vestments to include Gate
- [x] Note: Gate and Circle Gate already have Gate in their names

## Division Renaming
- [x] Rename "Gate" to "Media Gate" for visual media division
- [x] Rename "Euro Rack Gate" to "Circuit Gate" for synthesizer division
- [x] Update all references in overview cards
- [x] Update all references in detail sections
- [x] Update navigation menu labels

## Simplify Herbal Division Name
- [x] Rename "Herbal Essences Gate" to "Herbal Gate"
- [x] Update all references in overview cards
- [x] Update all references in detail sections
- [x] Update navigation menu label

## Hero Text Update
- [x] Change "tactical design" to "tactical vestment design" in hero description

## Replace Essences with Incenses
- [x] Find all instances of "essences" in the site
- [x] Replace with "incenses" throughout
- [x] Update Herbal Gate division descriptions
- [x] Update overview cards

## Contact Form Subject Field Update
- [x] Remove subject field from contact form UI
- [x] Update backend to generate subject from name, email, and first characters of message
- [x] Update email templates with new subject format
- [x] Update tests to reflect new subject logic
