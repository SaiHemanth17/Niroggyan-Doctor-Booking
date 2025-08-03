# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).




# NirogGyan - Healthcare Appointment Booking Interface

This is a simple, responsive web application built for the NirogGyan frontend developer assignment. It allows users to browse doctors, view their profiles and availability, and book an appointment.

## Live Demo
[Link to your deployed application, if you choose to deploy it on Vercel or Netlify]

## Features
- View a list of doctors with their specializations.
- Search for doctors by name or specialization.
- View a detailed profile for each doctor, including available appointment slots.
- Book an appointment using a simple and clean form.
- Responsive design for mobile and desktop viewing.

## Tools & Libraries Used
- **Framework:** React.js (with Create React App)
- **Language:** TypeScript
- **Routing:** React Router
- **Styling:** Tailwind CSS
- **Backend (Optional):** Node.js/Express API serving static JSON data.
- **State Management:** React Hooks (`useState`, `useEffect`)

## Setup and Run Locally
1. Clone the repository: `git clone <YOUR_REPOSITORY_URL>`
2. Navigate to the project directory: `cd niroggyan-booking`
3. Install dependencies: `npm install`
4. Start the application: `npm start`
5. The app will be available at `http://localhost:3000`.

*(If you created the Node.js API, add instructions for running it here)*

## Challenges Faced & Solutions
- **Challenge:** Managing booking state across components.
- **Solution:** For this assignment, I passed handler functions as props to update the parent state upon form submission. With more time, I would implement React Context to provide a global state for appointments, making it accessible to any component without prop drilling.

- **Challenge:** Structuring the data for doctor availability.
- **Solution:** I decided on a nested array of objects (`availabilitySlots`) within each doctor object. This structure is flexible and easy to map over in the UI to display available time slots.

## Potential Improvements with More Time
- **Full-featured Backend:** Replace the mock API with a real database (like PostgreSQL or MongoDB) to persist appointments and user data.
- **User Authentication:** Add a login/signup system for patients.
- **Calendar Integration:** Allow users to see a full calendar view of a doctor's availability and add the booked appointment to their personal calendar (e.g., Google Calendar).
- **Advanced State Management:** For a larger application, I would integrate a more robust state management library like Redux Toolkit or Zustand.
- **Unit & Integration Testing:** Add tests using Jest and React Testing Library to ensure component reliability.
