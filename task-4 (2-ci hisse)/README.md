 Dashboard & Application Management

A React-based dashboard application for managing job applications with search, status filtering, pagination, URL-based state management, and an interactive application form.

 Features

 Dashboard
- View and manage applications.
- Search applications by applicant name.
- Filter applications by status:
  - All
  - Pending
  - Approved
  - Rejected
- Navigate through applications using pagination.
- Automatically reset pagination when filters change.

 URL State Management
- Store filter and pagination states in URL query parameters.
- Preserve selected filters after page refresh.
- Support browser Back and Forward navigation.

 Application Form
- Controlled form inputs using React state.
- Track form changes (dirty state).
- Display submitting state.
- Show success feedback after submission.
- Clear form fields after successful submission.
- Preserve form data when dashboard filters change.

 Technologies Used
- React
- TypeScript
- Vite
- React Router DOM
- CSS
- Vitest
- React Testing Library
- Testing Library User Event
- jsdom

 Project Structure

src/
├── components/
│   ├── ApplicationForm.tsx
│   ├── ApplicationForm.css
│   ├── ApplicationForm.test.tsx
│   ├── SearchBar.tsx
│   ├── SearchBar.test.tsx
│   ├── StatusFilter.tsx
│   ├── StatusFilter.test.tsx
│   ├── Pagination.tsx
│   └── Pagination.test.tsx
├── data/
│   └── applications.ts
├── types/
│   └── Application.ts


Start the development server:
npm run dev

Testing
npm run test

Run the production build:
npm run build


Test Coverage

The project includes component tests for:

| Component | Tested functionality |
|---|---|
| SearchBar | Rendering and search input changes |
| StatusFilter | Rendering options and status changes |
| Pagination | Rendering, page navigation, disabled states |
| ApplicationForm | Rendering, input changes, submitting, success, form reset |

**Current component test count: 12 tests.**

 Project Goals

This project demonstrates practical experience with React state management, controlled components, URL synchronization, reusable UI components, form handling, and component testing.


