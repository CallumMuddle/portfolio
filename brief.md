\# Personal Portfolio Website — Development Brief



\## 1. Project Overview



I want to create a personal portfolio website showcasing my work in creative computing, game development, game design, programming and interactive systems.



The website should feel like an interactive retro-futuristic computer terminal containing an archive of my creative projects.



The website itself should demonstrate my interest in interactive experiences and systems design, while remaining professional, accessible and easy to navigate.



I have attached two reference images



\- A Draw.io wireframe showing the intended website structure.

\- A concept image showing the intended visual aesthetic.



Use these as the primary references for the website's layout and appearance.



\## 2. Technical Requirements



\- Use Astro as the main website framework.

\- Use Markdown and Astro content collections to manage project pages.

\- Use HTML, CSS, SVG and JavaScript for styling and interactivity.

\- Use reusable components and layouts.

\- Avoid unnecessary dependencies.

\- No database or backend should be required.

\- Ensure compatibility with GitLab Pages.

\- Provide the complete editable source code.

\- The website must be easy to maintain using VS Code and Obsidian.



Keep the website's content, styling and functionality separate wherever possible.



\## 3. Visual Aesthetic



The website should use an amber retro-futuristic terminal aesthetic, inspired by



\- Fallout's Pip-Boy and computer terminals.

\- Vintage monochrome CRT monitors.

\- Retro science fiction technology.

\- Industrial computer interfaces.

\- Old military and field terminals.

\- Digital archive systems.



The website should feel like a functional physical device rather than a conventional website with a retro theme applied to it.



\### Colour Palette



Use the following colours as a starting point, adjusting them where necessary



\- Main background #100D08

\- Secondary background #21180E

\- Primary amber #FFB347

\- Bright highlights #FFD080

\- Muted amber #99703C

\- Industrial metal #302B25



Use amber as the primary interface colour throughout the website.



\### Typography



\- Use retro terminal or monospaced fonts for headings, navigation, dates and technical labels.

\- Use readable typography for longer paragraphs and project documentation.

\- Consider fonts such as VT323, IBM Plex Mono, JetBrains Mono and Share Tech Mono.

\- Avoid making large amounts of text difficult to read.



\### Interface Styling



Include



\- Subtle CRT scanlines.

\- Soft amber text glow.

\- Dark translucent interface panels.

\- Thin illuminated borders.

\- Technical labels and decorative markings.

\- Subtle screen curvature or vignette.

\- Blinking terminal cursors where appropriate.

\- Mechanical and digital interface details.

\- Restrained hover animations.

\- Subtle background noise or grain.



Avoid excessive flickering, distortion or visual effects that interfere with reading.



\## 4. Physical Terminal Bezel



On desktop and laptop displays, the website should appear inside a physical retro-futuristic computer terminal.



The physical bezel should surround the edges of the browser viewport and remain stationary while the website content scrolls inside it.



\### Bezel Appearance



The casing should feature



\- Dark weathered industrial metal.

\- Subtle scratches and wear.

\- Mechanical screws.

\- Ventilation grilles.

\- Small identification labels.

\- Indicator lights.

\- Rotary knobs.

\- Physical buttons or switches.

\- A slightly recessed screen.



The bezel should occupy no more than approximately 5% of each screen edge, with a maximum pixel thickness to prevent it becoming excessively large on high-resolution displays.



The website content should remain the primary focus.



\### Bezel Implementation



\- Do not use a single stretched image for the entire bezel.

\- Use CSS, SVG, modular assets or nine-slice scaling.

\- Keep screws, corners, knobs and switches at consistent proportions.

\- Use repeatable textures for scalable surfaces.

\- Keep interactive hardware separate from decorative artwork.

\- Implement the bezel as an independent, reusable component.



Initially, attempt to create the bezel procedurally using CSS and SVG.



If additional artwork or textures are necessary, use placeholders and clearly document which assets are required.



\## 5. Interactive Hardware Controls



Where practical, the physical hardware surrounding the terminal should have real functionality.



Suggested controls include



\### Brightness Knob



Adjusts the perceived brightness of the terminal display within a readable range.



\### Contrast  CRT Intensity Knob



Adjusts the intensity of scanlines, glow and other CRT effects.



\### Project Selection Dial



Rotating the dial navigates between projects in the timeline.



Selecting a project should



\- Scroll to its position in the timeline.

\- Highlight its project card.

\- Change the active background image.



The dial should remain synchronised with normal scrolling.



\### Display Mode Switch



Switch between



\- Terminal Mode Physical bezel and CRT effects.

\- Clean Mode Simplified interface without the bezel or CRT effects.



\### Audio Switch — Optional



Enables or disables subtle mechanical interface sounds.



Audio must be disabled by default.



\### Reset Control



Restores the default display settings.



\### Indicator Lights



Use small illuminated indicators to represent system activity, display settings or timeline progression.



All hardware controls should provide visual feedback when interacted with.



Where appropriate, remember the user's preferences using local storage.



All controls must support keyboard interaction and have accessible labels.



Do not make decorative controls essential for navigating the website.



\## 6. Website Structure



The website should consist of



\- One main scrolling homepage.

\- Separate individual project pages.



The homepage should contain the following sections in order



1\. Navigation bar.

2\. About Me.

3\. Project Timeline.

4\. See More button.

5\. Contact section.



Do not create separate About Me or Contact pages.



\## 7. Navigation Bar



The navigation bar should remain visible while scrolling and retain a consistent design across all pages.



Include



\- Logo or portfolio name.

\- Home.

\- Projects with a separate dropdown arrow.

\- Contact.



\### Navigation Behaviour



Home



Clicking Home smoothly scrolls to the top of the homepage.



Projects



Clicking the Projects text smoothly scrolls to the project timeline on the homepage.



Projects Dropdown



Clicking the dropdown arrow opens a list of individual projects.



Selecting a project opens its dedicated project page.



The dropdown should automatically populate from the project content collection.



Contact



Clicking Contact smoothly scrolls to the contact section at the bottom of the homepage.



Navigation from Individual Project Pages



When visiting an individual project page, clicking Home, Projects or Contact should return the visitor to the relevant section of the homepage.



Ensure that dropdowns work with both mouse and keyboard interaction.



\## 8. About Me Section



Create a prominent introductory section at the top of the homepage.



This section should include



\- My name or portfolio identity.

\- A short introduction.

\- My creative and technical interests.

\- My primary areas of expertise.

\- An optional image or artwork.

\- A button that scrolls to the project timeline.



Present this section as a terminal user profile or system readout.



Use placeholder content that I can easily replace.



The written content should be editable separately from the website's components.



\## 9. Project Timeline



The project timeline is the main feature of the homepage.



\### Layout



\- Use a central vertical timeline.

\- Alternate project cards between the left and right sides.

\- Connect each card to the central timeline.

\- Display projects in reverse chronological order, with the newest first.

\- Automatically group projects by year.

\- Display year markers along the central timeline.

\- Give the timeline a technical archive aesthetic.



Each project card should include



\- Project title.

\- Cover image.

\- Date.

\- Category.

\- Short description.

\- Optional project status.

\- An Open Project or Open Entry button.



Clicking anywhere appropriate on the project card should open the individual project page.



\### Timeline Animations



\- The central timeline should progressively illuminate as the visitor scrolls.

\- Project cards should subtly animate into view.

\- The currently active project should be highlighted.

\- Year markers should resemble archive or chapter markers.

\- Connecting lines should match the amber terminal aesthetic.

\- Animations should be smooth and restrained.



\### See More Button



Initially display a limited number of recent projects.



Include a See More Entries button at the bottom of the timeline that reveals additional older projects without leaving the homepage.



Hide the button when all projects are visible.



The number of initially visible projects should be easily configurable.



\## 10. Dynamic Project Backgrounds



The homepage should feature a scroll-reactive background system.



The background should change depending on which project the visitor is currently viewing.



\### Behaviour



\- Keep the background fixed relative to the visible terminal screen while the foreground content scrolls.

\- When a project reaches the central area of the viewport, transition to its associated background image.

\- Smoothly crossfade between background images.

\- Highlight the active project card.

\- Return to a default background when outside the project timeline.

\- Optionally include a subtle parallax effect.



For example



\- Unsubscribe could use an image of a retro office or computer interface.

\- Dark Souls TTRPG could use a dark fantasy environment.

\- Collaborate could use a natural or forest environment.

\- The Cheating Card Game could use an image of cards or a tabletop.



These are placeholder examples. I will provide the actual project artwork.



\### Background Appearance



\- Apply a dark overlay to maintain text readability.

\- Integrate the backgrounds into the amber terminal aesthetic.

\- Use subtle colour grading where appropriate.

\- Preserve the original appearance of important project images where possible.

\- Avoid overwhelming the foreground content.



Each project should support its own



\- Background image.

\- Cover image.

\- Optional accent colour.

\- Background positioning.

\- Optional background overlay intensity.



These settings should be configurable through Markdown frontmatter.



Projects without a custom background should use a default fallback.



Optimise image loading and avoid unnecessarily loading large background images.



\## 11. Individual Project Pages



Every project should have its own dedicated blog-style or case-study page.



Example routes



\- projectsunsubscribe

\- projectsdark-souls-ttrpg

\- projectscollaborate

\- projectscheating-card-game



Each page should retain the overall amber terminal aesthetic while incorporating its own project imagery.



The pages should resemble individual files or entries being accessed from the project archive.



\### Project Content



Support flexible content including



\- Project title.

\- Cover image.

\- Project overview.

\- Development process.

\- Design decisions.

\- Research.

\- Prototypes.

\- Screenshots.

\- Image galleries.

\- Videos.

\- Software and skills used.

\- Code examples.

\- Final outcomes.

\- Personal reflections.

\- External links.

\- Downloadable files.

\- Playable game embeds where practical.



Do not force every project to follow the same headings or content structure.



Each project should support different amounts and types of content.



Include a clear way to return to the project timeline.



\## 12. Markdown Content Management



This is one of the most important requirements.



I must be able to add, edit and remove projects using Markdown in VS Code or Obsidian without modifying the website's source code.



Use Astro content collections to automatically generate project pages and related navigation.



Each project should have its own folder containing its Markdown document and associated media.



Example structure



&#x20;   src

&#x20;     content

&#x20;       projects

&#x20;         unsubscribe

&#x20;           index.md

&#x20;           cover.webp

&#x20;           background.webp

&#x20;           prototype.png

&#x20;           gameplay.png

&#x20;         dark-souls-ttrpg

&#x20;           index.md

&#x20;           cover.webp

&#x20;           background.webp

&#x20;     components

&#x20;     layouts

&#x20;     pages

&#x20;     styles



\### Markdown Frontmatter



Each project should support metadata similar to



&#x20;   ---

&#x20;   title Unsubscribe

&#x20;   date 2026-11-29

&#x20;   category Game Development

&#x20;   description A short description of the project.

&#x20;   status In Development

&#x20;   cover .cover.webp

&#x20;   background .background.webp

&#x20;   backgroundPosition center

&#x20;   accent #FFB347

&#x20;   skills \[Unity, C#, Game Design]

&#x20;   featured true

&#x20;   draft false

&#x20;   ---



The Markdown content underneath should support standard Markdown formatting.



Configure Astro to correctly resolve relative media paths from each project's folder.



\### Automatic Project Generation



When I add a new project folder and Markdown file, the website should automatically



\- Generate its individual project page.

\- Add the project to the homepage timeline.

\- Sort it into the correct chronological position.

\- Place it under the correct year marker.

\- Add it to the Projects navigation dropdown.

\- Display its cover image.

\- Configure its dynamic background.

\- Apply the appropriate styling.



When I remove a project or mark it as a draft, it should no longer appear publicly.



I should never need to manually edit routing, navigation or timeline components when adding a project.



\### Markdown Features



Support



\- Headings.

\- Paragraphs.

\- Bold and italic text.

\- Ordered and unordered lists.

\- Tables.

\- Blockquotes.

\- Images.

\- Links.

\- Code blocks with syntax highlighting.

\- Horizontal dividers.



Provide an easy, documented way to include



\- Image galleries.

\- Video embeds.

\- Download buttons.

\- Interactive game embeds.



Keep standard Markdown as the primary editing format.



If advanced components require special syntax, document that syntax clearly.



\### Project Template



Include a reusable example project folder outside the published collection that I can duplicate when creating new projects.



Include placeholder content demonstrating the available formatting and media features.



\## 13. Contact Section



The contact section should appear at the bottom of the homepage.



Style it like a communications terminal or contact directory.



Include configurable links for



\- Email.

\- GitLab.

\- GitHub.

\- LinkedIn.

\- Itch.io.

\- Other relevant professional platforms.



Use placeholder links that I can easily replace or remove.



Do not display platforms that have not been configured.



\## 14. Responsive Design



The website must work across



\- Desktop monitors.

\- Ultrawide monitors.

\- Laptops.

\- Tablets.

\- Mobile phones.



\### Desktop and Laptop



\- Display the physical terminal bezel.

\- Keep the bezel relatively thin.

\- Display functional hardware controls where space permits.

\- Use the alternating two-sided project timeline.

\- Keep the terminal background fixed behind the scrolling content.



\### Tablet



\- Simplify or remove the physical bezel depending on available screen space.

\- Adapt the timeline to the available width.

\- Move hardware controls into a display settings menu where necessary.



\### Mobile



\- Completely remove the physical bezel.

\- Retain the amber terminal interface and visual identity.

\- Use a single-sided vertical timeline.

\- Stack project cards vertically.

\- Provide touch-friendly navigation.

\- Simplify the Projects dropdown into an appropriate mobile menu.

\- Move display controls into a compact settings panel.

\- Optimise or simplify background animations for mobile performance.



The mobile version should not simply be a scaled-down desktop website.



All versions should display the same content and provide the same essential functionality.



\## 15. Optional Immersive Features



If appropriate, include some of the following after the core website is working



\- A short, skippable terminal boot sequence.

\- An Accessing Archive animation when opening a project.

\- Blinking terminal cursors.

\- System status readouts.

\- Automatically generated project identification numbers.

\- Optional mechanical button sounds.

\- A timeline progress indicator.

\- Subtle animated background grids.

\- Small decorative system messages.

\- Hidden experimental features or Easter eggs.



These features should not delay navigation or interfere with accessibility.



The website should remain fully usable with all optional effects disabled.



\## 16. Asset Management



Use a clear asset management system.



Organise shared assets into folders for



\- Terminal casing.

\- Metal textures.

\- Hardware controls.

\- Interface icons.

\- Default background imagery.

\- Fonts.

\- Audio.



Attempt to create interface components using CSS and SVG wherever practical.



If external image assets are required



\- Use appropriately licensed assets.

\- Document their sources and licences.

\- Use placeholders where necessary.

\- Explain which assets need replacing.

\- Document recommended dimensions and formats.

\- Make replacement straightforward.



Do not use a flattened image of the reference website as the actual interface.



The finished website must consist of real, interactive web components.



\## 17. Accessibility and Performance



Ensure the website remains comfortable and practical to use.



\- Maintain sufficient text contrast.

\- Support keyboard navigation.

\- Include visible focus indicators.

\- Support screen readers.

\- Provide alternative text for images.

\- Respect reduced-motion preferences.

\- Allow CRT effects to be disabled.

\- Avoid rapid flashing and excessive flickering.

\- Optimise images.

\- Lazy-load appropriate media.

\- Prevent unnecessary horizontal scrolling.

\- Maintain good performance on mobile devices.

\- Avoid intrusive loading screens.

\- Ensure standard browser navigation works correctly.



The aesthetic should enhance the website rather than obstruct it.



\## 18. Customisation



Make the following settings easy to customise



\- Website name.

\- About Me content.

\- Contact information.

\- Social links.

\- Default background image.

\- Primary and secondary colours.

\- Fonts.

\- Bezel thickness.

\- CRT effect intensity.

\- Animation speeds.

\- Initially visible project count.

\- Project metadata.



Use clearly labelled configuration files and CSS variables where appropriate.



I should be able to change the website's content and basic appearance without having to understand its entire codebase.



\## 19. Example Projects



Include four placeholder projects to demonstrate how the website works



\### Unsubscribe



Category Game Development



A game exploring dark patterns and frustrating online subscription cancellation processes.



\### Dark Souls TTRPG



Category Game and Systems Design



A tabletop role-playing game inspired by Dark Souls, focusing on custom mechanics and interconnected gameplay systems.



\### Collaborate



Category Interactive Experience



An environmental game encouraging exploration and reflection on the player's surroundings.



\### The Cheating Card Game



Category Game Design



An experimental card game in which cheating is incorporated into the mechanics.



Use placeholder dates and images that I can replace.



Do not invent claims about my achievements or project outcomes.



\## 20. Documentation



Include a beginner-friendly README explaining



\- How to install dependencies.

\- How to open the project in VS Code.

\- How to run the website locally.

\- How to preview changes.

\- How to edit the About Me section.

\- How to change contact information.

\- How to add a project.

\- How to edit an existing project.

\- How to remove or hide a project.

\- How to add images and backgrounds.

\- How to embed videos.

\- How to create image galleries.

\- How to customise colours and fonts.

\- How to modify or replace the bezel.

\- How to configure hardware controls.

\- How to disable optional effects.

\- How to build the website.

\- How to deploy it through GitLab Pages.



Include a working GitLab CICD deployment configuration and explain any required base-path settings.



\## 21. Development Order



Develop the website in the following stages



\### Phase 1 — Website Foundation



\- Astro project setup.

\- Markdown content management.

\- Homepage structure.

\- Navigation.

\- Individual project pages.

\- Automatically generated timeline.



\### Phase 2 — Terminal Aesthetic



\- Amber colour palette.

\- Typography.

\- Terminal panels.

\- CRT effects.

\- Responsive styling.



\### Phase 3 — Dynamic Backgrounds and Animation



\- Scroll-based background transitions.

\- Timeline progression.

\- Active project highlighting.

\- Hover effects.



\### Phase 4 — Physical Terminal Bezel



\- Modular industrial casing.

\- Metal textures.

\- Screws and ventilation details.

\- Responsive frame implementation.



\### Phase 5 — Interactive Hardware



\- Brightness knob.

\- CRT intensity control.

\- Project selection dial.

\- Display mode switch.

\- Optional sound controls.

\- Persistent settings.



\### Phase 6 — Testing and Documentation



\- Desktop testing.

\- Mobile testing.

\- Accessibility.

\- Performance.

\- GitLab Pages deployment.

\- README and project templates.



Prioritise a fully working website over optional decorative features.



\## 22. Final Deliverables



Provide



\- Complete editable Astro source code.

\- Responsive homepage.

\- Automatically generated Markdown project pages.

\- Dynamic project timeline.

\- Scroll-reactive project backgrounds.

\- Amber CRT terminal styling.

\- Responsive physical bezel.

\- Functional hardware controls.

\- Example project folders.

\- Reusable project template.

\- Clearly organised assets.

\- Configuration files.

\- GitLab Pages deployment configuration.

\- Complete README.



The final result should be a distinctive, interactive and maintainable portfolio website that I can continue developing independently throughout my university studies and professional career.

