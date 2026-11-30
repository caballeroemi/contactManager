ContactManager

A simple contact management application built with React and TypeScript. This project allows users to enter their name and company, submit the information to an API, and see a personalised welcome message.

Features

Controlled form inputs for name and company.

Form validation to prevent empty submissions.

API requests using Fetch API.

POST requests to send contact information.

Async/await for handling asynchronous operations.

Error handling with try/catch.

Loading state while submitting the form.

Conditional rendering for error messages and welcome information.

Technologies Used

React

TypeScript

Vite

CSS

Fetch API

JSONPlaceholder API

Getting Started

1. Clone the repository

git clone YOUR_REPOSITORY_URL

2. Navigate to the project folder

cd contact-manager

3. Install dependencies

npm install

4. Start the development server

npm run dev

Open the local URL provided by Vite in your browser.

How It Works

The user enters their name and company.

The form validates that both fields are completed.

The application sends a POST request to JSONPlaceholder.

While the request is processing, the button displays a loading message.

If the request succeeds, the application displays a personalised welcome message.

If the request fails, an error message is displayed.

What I Learned

Through this project, I practised:

Managing component state with useState.

Passing data between React components using props.

Handling form events in TypeScript.

Working with APIs using fetch().

Handling asynchronous operations with async/await.

Managing errors with try/catch/finally.

Rendering content conditionally.

Validating user input.

Future Improvements

Add a list of saved contacts.

Allow users to edit and delete contacts.

Connect the application to a real backend and database.

Improve the user interface and responsive design.

API

This project uses JSONPlaceholder to simulate API requests. Submitted data is not permanently stored.

Project: ContactManager
Built with: React, TypeScript and Vite




# Contact Manager

A simple Contact Manager built with React and TypeScript.

## Preview

![Contact Manager Dashboard](src/img/1.png)
