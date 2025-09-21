# PII De-identification Streaming System

## Overview

This application is a PII De-identification Streaming System. It allows authenticated users to upload documents (images, PDFs, CSVs) and automatically detects and anonymizes personally identifiable information (PII). The system provides a clear before-and-after view of the data, ensuring sensitive information is protected.

## Project Outline

### Features

*   **User Authentication:** Simple and secure login flow with Firebase Authentication, including email/password and Google sign-in options.
*   **File Upload & Processing:** Server-side file handling and PII anonymization using Next.js Server Actions.
    *   **Image Redaction:** Automatically blacks out PII in images.
    *   **Textual PII Detection:** Extracts text from PDFs and CSVs.
    *   **LLM-Powered Analysis:** Uses a Large Language Model to identify PII in text and generate fake replacements.
*   **Results Visualization:**
    *   Displays a list of processed files with their status (Processing, Completed, Failed).
    *   A modal view shows the redacted image or a detailed table of original vs. anonymized data for text files.
*   **Notifications:** Provides real-time feedback on file processing status via toasts.
*   **Backend Services:** Firebase for authentication, storage, and database.

### Design & Style

*   **Framework:** Next.js with App Router.
*   **UI Library:** `shadcn/ui` for core components (Cards, Buttons, Dialogs, Tables, etc.).
*   **Styling:** `tailwindcss` for utility-first CSS.
*   **Icons:** `lucide-react` for clean and modern iconography.
*   **Layout:** Responsive, centered layout that works well on different screen sizes.
*   **Typography:** Clear hierarchy with distinct styles for headings, body text, and labels.
*   **Color Palette:** A professional and modern palette with gradients, depth, and interactive "glow" effects.

## Current Plan: Firebase Storage and Firestore Integration

*   **Objective:** To integrate Firebase Storage for file uploads and Firestore for metadata management, enabling persistent data storage and real-time updates.
*   **Next Steps:**
    1.  **Modify Server Action:** Update the `processFile` Server Action to upload files to Firebase Storage and create a corresponding document in a new "files" Firestore collection.
    2.  **Implement Real-time Updates:** Refactor the home page to fetch the file list from Firestore and listen for real-time updates, ensuring the UI is always in sync with the backend.
    3.  **Secure with Rules:** Implement Firebase Security Rules for both Storage and Firestore to ensure that users can only access their own files.

## Completed Plans

### Build and Runtime Error Resolution

*   **Objective:** To diagnose and resolve a series of build and runtime errors to bring the application to a stable, runnable state.
*   **Steps Taken:**
    1.  **CSS Syntax:** Corrected a syntax error in `globals.css`.
    2.  **Missing Implementations:** Provided dummy implementations for `EditImage`, `ExtractDataFromUploadedFile`, and `InvokeLLM` in `src/integrations/Core.ts` to resolve build failures.
    3.  **Type Definition:** Added the missing `userId` property to the `ProcessedFile` interface in `src/entities/ProcessedFile.ts`.
    4.  **Tailwind Configuration:** Corrected the `darkMode` configuration in `tailwind.config.ts` from an array to a string.
    5.  **Firebase Admin SDK:** Refactored `src/lib/firebase-admin.ts` to use `admin.credential.applicationDefault()` for more robust authentication.
    6.  **Environment Configuration:** Updated `.idx/dev.nix` to set the `GOOGLE_APPLICATION_CREDENTIALS` environment variable, ensuring the Firebase Admin SDK can authenticate correctly.

### Code Cleanup & Refinement

*   **Objective:** To resolve outstanding errors and refactor the code for better stability and maintainability.
*   **Steps Taken:**
    1.  **Replaced `useAppLevelAuth`:** Swapped the outdated `useAppLevelAuth` hook with the new `useAuth` hook.
    2.  **Removed `createPageUrl`:** Eliminated the call to the non-existent `createPageUrl` utility.
    3.  **Fixed `toast` Usage:** Corrected the `toast` function calls by adding the required `variant` property.
    4.  **Refactored Server Action Call:** Replaced `useActionState` with `useTransition` to resolve an argument mismatch.
    5.  **Deleted Unused Files:** Removed the now-unused `useAppLevelAuth.ts` and `utils/index.ts` files.

### Firebase Authentication

*   **Objective:** To implement a secure and user-friendly authentication flow.
*   **Steps Taken:**
    1.  **Login Page:** Created a new login page at `/login` with a form for email/password and Google sign-in.
    2.  **`useAuth` Hook:** Implemented a `useAuth` hook to provide a simple way to access the user's authentication state.
    3.  **`AuthGuard` Component:** Created an `AuthGuard` component to protect routes from unauthenticated access.
    4.  **Layout Update:** Updated the main layout to conditionally render the `AuthGuard` and display the user's authentication status.

### Firebase Integration

*   **Objective:** To integrate Firebase for backend services, starting with the initial setup.
*   **Steps Taken:**
    1.  Added the Firebase server configuration to `.idx/mcp.json`.
    2.  Installed the `firebase` and `firebase-admin` npm packages.
    3.  Created `src/lib/firebase.ts` to initialize the client-side Firebase SDK with the provided project configuration.
    4.  Created `src/lib/firebase-admin.ts` to initialize the server-side Firebase Admin SDK using a secure service account key.
    5.  Added the `serviceAccountKey.json` to `.gitignore` to protect sensitive credentials.

### Refactor to Server Actions

*   **Objective:** To improve the application's architecture and security by refactoring the file processing logic from a client-side function into a Next.js Server Action.
*   **Steps Taken:**
    1.  Created a new `src/app/actions.ts` file to house the Server Action.
    2.  Defined a new `processFile` Server Action that encapsulates the entire file upload and PII anonymization pipeline.
    3.  Modified `src/app/page.tsx` to call this new action and manage the state updates based on the action's result.
    4.  Updated the `FileUpload` component to use a `<form>` element and the `action` prop to invoke the Server Action, providing a more robust and progressively enhanced user experience.

### UI Enhancement

*   **Objective:** To create a more robust, rich, and visually appealing user interface, aligning with modern design principles.
*   **Steps Taken:**
    1.  **Modernized UI:** Updated `page.tsx`, `FileUpload.tsx`, and `ProcessedFileList.tsx` with a new, modern design.
    2.  **Enhanced Aesthetics:** Implemented a new color palette, improved typography, added depth with shadows, and included a background texture.
    3.  **Improved Interactivity:** Added hover effects and subtle transitions to buttons and file lists.
    4.  **Code Cleanup:** Resolved all new linting errors and warnings that arose from the UI changes, ensuring code quality.

### Initial Setup & Linting

*   **Objective:** Refactor the initial codebase to resolve all linting errors and establish a strong, type-safe foundation.
*   **Steps Taken:**
    1.  Created `src/entities/ProcessedFile.ts` to define a strict type for the core data entity.
    2.  Refactored `src/app/page.tsx`, `src/components/home/AnonymizationResult.tsx`, and `src/components/home/ProcessedFileList.tsx` to use the strict `ProcessedFile` type.
    3.  Cleaned up unused imports and strengthened types in UI components and hooks.
    4.  Ran `npm run lint -- --fix` to verify all issues were resolved.
