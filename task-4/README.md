Accessible Application Form

An accessible application form built with React and TypeScript. The form includes input validation, loading states, success and error handling, and keyboard accessibility.

 Technologies

- React
- TypeScript
- Vite
- CSS
- Vitest
- React Testing Library
- User Event

Features

- Email validation
- Motivation field validation (100–1000 characters)
- Optional portfolio URL validation
- Field-specific error messages
- Loading state during submission
- Success and error messages
- Preserves entered data after failed submissions
- Prevents duplicate submissions
- Keyboard navigation support
- Visible keyboard focus indicator

 

Navigate to the project folder:
cd task-4


Install dependencies:
npm install


Start the development server:
npm run dev


 Running Tests

Run the test suite:
npm run test


The tests cover:

1. Invalid input
2. Successful submission
3. Server error
4. Network error

 Accessibility

- Every form field has an associated label.
- Validation errors are displayed with text.
- Keyboard navigation works using Tab and Shift + Tab.
- The submit button can be activated using Enter.
- Keyboard focus is visually indicated.
- Form controls include accessibility attributes.

 Project Structure


src/
├── components/
│   └── ApplicationForm.tsx
├── services/
│   └── applicationApi.ts
├── tests/
│   └── ApplicationForm.test.tsx
└── setupTests.ts


 Notes
 Mock API
This project uses a mock API instead of a real backend to simulate form submission scenarios.

The mock API supports three scenarios:
- **Success:** Simulates a successful form submission.
- **Server Error:** Simulates a server-side error (500).
- **Network Error:** Simulates a network connection failure.

A 2-second delay is added to simulate an asynchronous API request.
These scenarios help test the form's loading, success, and error states without requiring a real backend.


