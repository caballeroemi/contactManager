# Contact Manager

A modern and responsive Contact Manager application built with **React, TypeScript and CSS**.

The application allows users to enter their name and company, submit their information through an API request, and access a personalised dashboard.

## Preview

![Contact Manager Dashboard](./src/img/1.png)

## Features

- **Contact Form:** Enter your name and company.
- **Form Validation:** Prevents empty submissions.
- **API Integration:** Sends contact information using the Fetch API.
- **Async/Await:** Handles asynchronous API requests.
- **Loading State:** Displays a loading message while submitting.
- **Error Handling:** Displays an error message if the request fails.
- **Dashboard:** Shows a personalised welcome screen.
- **Responsive Design:** Adapts to different screen sizes.

## Built With

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| TypeScript | Type safety |
| CSS3 | Styling and responsive layout |
| Vite | Development environment |
| Fetch API | Sending HTTP requests |
| JSONPlaceholder | Mock API |

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd unit3-smallProject-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## How It Works

1. The user enters their name and company.
2. React validates the form.
3. The application sends a POST request to JSONPlaceholder.
4. The application handles the API response.
5. After a successful response, the dashboard displays the submitted information.

## Project Structure

```text
src/
├── img/
│   └── 1.png
├── App.tsx
├── App.css
├── ContactManager.tsx
├── index.css
└── main.tsx
```

## What I Learned

Through this project, I practised:

- Building reusable React components.
- Managing component state with `useState`.
- Passing data between components using props.
- Creating controlled forms.
- Handling form submission events.
- Working with TypeScript interfaces.
- Making API requests with Fetch.
- Managing asynchronous operations with `async/await`.
- Implementing loading and error states.
- Creating responsive layouts with CSS.

## Future Improvements

- Store multiple contacts.
- Display all contacts in a list.
- Add edit and delete functionality.
- Connect to a persistent backend database.
- Implement search and filtering.

## API Note

This project uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/) as a mock REST API. POST requests simulate creating contacts, but the data is not permanently stored.

---

**Developed as a personal learning project using React and TypeScript.**

## Getting Started

### 1. Clone the repository

```bash
