# Future Tales AI

## Current State
The project currently has 6 screens: Splash, Login, Signup, Dashboard, Course List, and AI Chat. All screens use dummy data with a dark neon theme, glassmorphism cards, and glowing buttons.

## Requested Changes (Diff)

### Add
- Landing Page with animated AI Welcome Agent (cinematic intro, skip/replay, hero section, platform highlights, how-it-works, testimonials)
- Full Student Dashboard: progress overview, daily study plan, course roadmap, AI mentor chat widget, certificates list
- Course Catalog with filters (category, language, difficulty), search bar, and course cards (School Subjects, Competitive Exam Prep, Professional Skills)
- Professional Skills courses: Python, JavaScript, C++, Java, Ethical Hacking, AI, Marketing, Business, Entrepreneurship, Video Editing, Graphic Design, Content Creation
- Course Detail Page: title, description, AI teacher intro, chapter/lesson list, enroll button, live class schedule, recorded lessons access
- Live AI Classroom: AI teacher avatar on digital board, simulated voice/subtitle UI, live Q&A panel, reaction buttons, participant list
- Recorded Lessons: video player UI with chapter markers, subtitle toggle, playback speed control
- Gamification Center: points/rewards, achievement badges, skill challenges, interactive quizzes
- Settings: language preferences, profile settings
- About Us page (static)
- Contact Us page (with contact form)
- Privacy Policy page (static)
- Navigation bar with links to all major sections
- Footer with links

### Modify
- Replace existing 6-screen app entirely with the new full-featured platform
- Expand course list to include all specified categories and subjects
- Upgrade visual design: more cinematic, neon-heavy, animations throughout

### Remove
- Old minimal 6-screen structure (replaced by full platform)

## Implementation Plan
1. Build multi-page React app with React Router for all pages
2. Landing Page with animated AI Welcome Agent overlay (animated avatar, typewriter text, skip button)
3. Auth pages: Sign Up and Log In (UI only, navigate to dashboard on submit)
4. Student Dashboard with tabs: Progress, Daily Plan, Roadmap, AI Chat, Certificates
5. Course Catalog with dummy course data (all categories and subjects including all professional skills)
6. Course Detail page with chapter list, enroll, and schedule
7. Live Classroom page: simulated AI teacher UI, chat panel, participants
8. Recorded Lessons page: video player UI with controls
9. Gamification Center: badges grid, points, quiz UI, challenges
10. Settings page: language + profile form
11. About Us, Contact Us (form), Privacy Policy static pages
12. Global nav bar and footer
13. Dark neon theme throughout with glassmorphism, glowing elements, smooth animations
