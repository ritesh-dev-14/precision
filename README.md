# React + Vite

## Google Sheets contact form

The form submits to the server-side `/api/contact` endpoint, which forwards
validated enquiries to Google Apps Script. The token is kept on the server and
is never sent to the browser.

1. Rotate the token used by the Apps Script. Store the new value as the
   `CONTACT_FORM_TOKEN` Script Property and read it in `Code.gs` with
   `PropertiesService.getScriptProperties().getProperty("CONTACT_FORM_TOKEN")`.
2. Set `GOOGLE_APPS_SCRIPT_TOKEN` to that same new value in Vercel's project
   environment variables. For local development, copy `.env.example` to
   `.env.local` and set the value there.
3. Redeploy the Apps Script web app and Vercel site after updating the
   configuration. Do not add the token to client code or commit it.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
