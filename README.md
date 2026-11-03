
# WEB102 Project 7 - Crewmates

Submitted by: Favour

## About This Project

XR Crew is a futuristic team-building web application
that allows users to create and manage a team of
specialists for virtual reality and augmented reality
development projects.

Users can recruit developers, designers, 3D artists,
and engineers, customize their attributes, and analyze
their team's strengths.

## Features

### Required Features

- [x] Users can create a new crewmate with a name
      and customizable attributes.
- [x] Users can view all created crewmates in a gallery.
- [x] Crewmates are sorted by creation date,
      with the newest appearing first.
- [x] Users can edit existing crewmates.
- [x] Updated information is reflected in the
      edit form and gallery.
- [x] Users can delete existing crewmates.
- [x] Each crewmate has a unique detail page.
- [x] Users can navigate from the detail page
      to the edit form.

### Stretch Features

- [x] Crewmates have role-based specialty options.
- [x] Crew statistics display information
      about the team's composition.
- [x] A Crew Success Score changes the
      appearance of the crewmate gallery.

## Video Walkthrough

![XR Crew Walkthrough](./public/Crewmates.gif)

## Technologies Used

- React
- JavaScript
- Vite
- React Router
- Supabase
- CSS
- Lucide React

## How to Run Locally

1. Clone the repository.
2. Run `npm install`.
3. Create a `.env.local` file containing:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
4. Run `npm run dev`.
5. Open the local URL provided by Vite.

## Notes

- This application uses Supabase for CRUD operations.
- Crewmates have unique IDs and individual profile pages.
- Crew statistics and the success metric are calculated
  from Supabase records.
- The demo uses fictional crewmate information.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
