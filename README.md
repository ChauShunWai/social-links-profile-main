# Frontend Mentor - Social links profile solution

This is a solution to the [Social links profile challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/social-links-profile-UG32l9m6dQ). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- See hover and focus states for all interactive elements on the page

### Screenshot

![Desktop view](./screenshots/desktop.png)
![Tablet view](./screenshots/tablets.png)
![Mobile view](./screenshots/mobile.png)

### Links

- Solution URL: [Link to solution](https://github.com/ChauShunWai/social-links-profile-main)
- Live Site URL: [Link to live site](https://klauschau-social-links-profile.netlify.app)

## My process

### Built with

- Semantic HTML5 markup
- CSS Grid
- Mobile-first workflow
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Vite](https://vite.dev/) - Build Tool
- [ESLint](https://eslint.org/) - Static code analysis tool
- [Prettier](https://prettier.io/) - Code formatting tool

### What I learned

I learned to set up Vite, ESLint, Prettier and Tailwind CSS in this project.

- I used Vite for build tool, code minification, and cache busting.
- Set up Prettier and plugins for sorting and wrapping long class list from Tailwind CSS, and also for self-closing HTML void elements.
- Then, use ESLint and many plugins for enforcing code quality and code style. Plugins include linting rules for HTML, CSS, and Tailwind CSS.
- Lastly, of course, I learned how to use the Tailwind CSS v4.3 library. I barely need to touch my CSS files now thanks to Tailwind CSS utilityfirst design pattern.

### Continued development

The reason why I spent so much time in figuring out how to set up the development dependencies (took me 3 days to set up ESLint and Prettier) is because I believe one day I will have to work out a project with other developers. Without standardized rules, the code quality and style are just gonna keep shifting every time someone pushes new code to the repository. I didn't have CI/CD pipeline setup yet, but imagine I made one and codes are always formatted and linted before merging to the main branch... CI/CD is definitely the next thing I would love to explore. Maybe I could start with GitHub Actions.

### Useful resources

- [Palettes Generator](https://coolors.co/generate) - This helped me brainstorm my color palettes.
- [Color Contrast Checker](https://coolors.co/contrast-checker) - This helps me make sure the button contrast is great enough for accessibility.
- [Tailwind CSS Color Generator](https://uicolors.app/generate/) - This helps me generate the complete Tailwind CSS color for my theme from one single color

### AI Collaboration

I used Copilot heavily when ESLint/Prettier isn't set up correct and I have no idea why. For example, I have a RangeError Max Stack Exceed - something like that - error appears on my Prettier output, and Copilot run some random commands and help me figure out it was that one rule that make sure I am using baseline features causing the error. I checked and confirmed there is existing issue already for that plugin library and the solution Pull Request is already made and ready to be released. Currently, I increased my max stack size in my VSCode setting. Hopefully, when the new version is out, I can use the plugin freely without any extra VSCode setting for workarounds.

## Author

- Website - [My github](https://github.com/ChauShunWai)
- Frontend Mentor - [@ChauShunWai](https://www.frontendmentor.io/home)
