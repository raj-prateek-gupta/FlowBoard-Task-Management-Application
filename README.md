# Trello -- Task Management Application

A Trello-inspired task management application built with **React 19,
Vite, Tailwind CSS, Ant Design, Axios, and the Trello REST API**.

The application provides an interactive workspace for organizing work
into boards, lists, cards, and checklists. It connects to a Trello
account so users can manage their tasks through a custom React
interface.

------------------------------------------------------------------------

## Table of Contents

-   [Overview](#overview)
-   [Features](#features)
-   [Screens and Components](#screens-and-components)
-   [Tech Stack](#tech-stack)
-   [Project Structure](#project-structure)
-   [Prerequisites](#prerequisites)
-   [Getting Started](#getting-started)
-   [Environment Variables](#environment-variables)
-   [Available Scripts](#available-scripts)
-   [How the Application Works](#how-the-application-works)
-   [Trello API Integration](#trello-api-integration)
-   [Development Notes](#development-notes)
-   [Troubleshooting](#troubleshooting)
-   [Author](#author)

------------------------------------------------------------------------

## Overview

This project demonstrates how a modern React application can integrate
with an external REST API to provide task-management functionality.

Users can:

1.  View the boards associated with their Trello account.
2.  Create boards and choose a background color.
3.  Open a board and manage its lists.
4.  Create lists and archive lists that are no longer needed.
5.  Add cards to lists, view card details, and delete cards.
6.  Organize cards with checklists and checklist items.
7.  Mark checklist items as complete or incomplete and track progress.

The application uses Trello as its data source. A valid Trello account
and API credentials are required for API-backed functionality.

## Features

### Boards

-   Fetch and display boards associated with the authenticated Trello
    account.
-   Create a new board.
-   Choose a background color while creating a board.
-   Open a board to view and manage its lists.

### Lists

-   Fetch and display lists belonging to a board.
-   Create a list within a board.
-   Archive a list when it is no longer required.

### Cards

-   Fetch and display cards inside their respective lists.
-   Create a card inside a list.
-   Delete a card.
-   Open a card-details modal to inspect and manage its information.

### Checklists

-   Fetch checklists associated with a card.
-   Create a checklist.
-   Delete an existing checklist.
-   Add checklist items.
-   Delete checklist items.
-   Mark checklist items as complete or incomplete.
-   Display checklist completion progress.

------------------------------------------------------------------------

## Screens and Components

The project is organized around two main pages:

### Boards page

The boards page displays the boards available in the connected Trello
account. It also provides the interface for creating a board and
navigating to a selected board.

### Board details page

The board details page displays the lists belonging to the selected
board. Each list contains its cards. Users can create or archive lists,
add or delete cards, and open card details to work with checklists.

### Main components

  Component               Responsibility
  ----------------------- ---------------------------------------------------
  `Navbar.jsx`            Application navigation and header
  `BoardCard.jsx`         Displays an individual board
  `CreateBoardCard.jsx`   Provides the board-creation interface
  `ListContainer.jsx`     Displays and organizes the lists on a board
  `ListCard.jsx`          Displays a list and its cards
  `CreateList.jsx`        Provides the interface for creating a list
  `CardDetail.jsx`        Displays card details and checklist functionality

------------------------------------------------------------------------

## Tech Stack

  Technology        Purpose
  ----------------- -------------------------------------------------
  React 19          Building reusable UI components
  Vite              Development server and production build tooling
  JavaScript        Application logic
  Tailwind CSS      Styling and responsive layouts
  Ant Design        UI components, modals, and interactive controls
  Axios             Making HTTP requests to the Trello API
  React Router      Client-side navigation and routing
  Trello REST API   Managing boards, lists, cards, and checklists
  Oxlint            JavaScript and React linting

------------------------------------------------------------------------

## Project Structure

``` text
trello-react-prateek/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── BoardCard.jsx
│   │   ├── CardDetail.jsx
│   │   ├── CreateBoardCard.jsx
│   │   ├── CreateList.jsx
│   │   ├── ListCard.jsx
│   │   ├── ListContainer.jsx
│   │   └── Navbar.jsx
│   │
│   ├── layouts/
│   │   └── MainLayout.jsx
│   │
│   ├── pages/
│   │   ├── BoardsPage.jsx
│   │   └── BoardDetails.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

> The structure above describes the main files and folders. Additional
> files may be present in the repository.

------------------------------------------------------------------------

## Prerequisites

Before running the application, make sure you have:

-   [Node.js](https://nodejs.org/) installed.
-   npm (usually included with Node.js).
-   A Trello account.
-   A Trello API key and token.

Check your installed versions:

``` bash
node --version
npm --version
```

------------------------------------------------------------------------

## Getting Started

### 1. Clone the repository

``` bash
git clone https://gitlab.com/RajPrateekGupta/trello-react-prateek.git
```

### 2. Navigate to the project directory

``` bash
cd trello-react-prateek
```

### 3. Install dependencies

``` bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root and add your Trello API
credentials:

``` env
VITE_TRELLO_API_KEY=your_trello_api_key
VITE_TRELLO_TOKEN=your_trello_api_token
```

Replace the placeholder values with your own credentials. See
[Environment Variables](#environment-variables) for more information.

### 5. Start the development server

``` bash
npm run dev
```

Vite will display a local URL in the terminal. Open that URL in your
browser to use the application.

### 6. Create a production build (optional)

``` bash
npm run build
```

To preview the generated production build locally:

``` bash
npm run preview
```

------------------------------------------------------------------------

## Environment Variables

The application uses Vite environment variables to access Trello API
credentials.

  Variable                Description
  ----------------------- ---------------------------------------------
  `VITE_TRELLO_API_KEY`   API key for Trello API access
  `VITE_TRELLO_TOKEN`     Trello token used to authorize API requests

### Obtaining Trello credentials

1.  Sign in to your Trello account.
2.  Open the [Trello Power-Ups administration
    page](https://trello.com/power-ups/admin).
3.  Create or select a Power-Up to obtain an API key.
4.  Follow Trello's authorization process to generate a token.
5.  Add the key and token to your local `.env` file.

### Credential security

-   Never commit your `.env` file or expose your API token in
    screenshots, logs, or public repositories.
-   Keep `.env` listed in `.gitignore`.
-   Share an `.env.example` file containing variable names and
    placeholder values only.
-   Vite exposes variables prefixed with `VITE_` to browser-side code.
    Therefore, these credentials are not secret once the application
    runs in a browser. For a public or production application, use a
    backend service to protect sensitive credentials and handle
    authorization.

Example `.env.example`:

``` env
VITE_TRELLO_API_KEY=your_trello_api_key
VITE_TRELLO_TOKEN=your_trello_api_token
```

------------------------------------------------------------------------

## Available Scripts

Run these commands from the project root:

  Command             Description
  ------------------- -------------------------------------------------
  `npm run dev`       Starts the Vite development server
  `npm run build`     Builds the application for production
  `npm run preview`   Serves the production build locally for preview
  `npm run lint`      Runs Oxlint checks

------------------------------------------------------------------------

## How the Application Works

The application uses React components to render the interface and Axios
to communicate with the Trello REST API.

A typical workflow is:

1.  **Load boards:** The application requests the boards associated with
    the Trello account.
2.  **Select a board:** The user opens a board, and the application
    loads its lists.
3.  **Manage lists:** The user creates a list or archives an existing
    one.
4.  **Manage cards:** Cards are loaded for each list. The user can
    create or delete cards and open a card's details.
5.  **Manage checklists:** From the card-details interface, the user can
    create or delete checklists and manage their items.
6.  **Track progress:** Checklist items can be marked complete or
    incomplete, allowing the user to track the work remaining on a card.

The Trello API stores and returns the board, list, card, and checklist
data used by the application.

------------------------------------------------------------------------

## Trello API Integration

The application communicates with the Trello REST API to retrieve and
update task-management data.

### API operations

  ----------------------------------------------------------------------------------------
  Operation               HTTP Method             Endpoint
  ----------------------- ----------------------- ----------------------------------------
  Fetch boards            `GET`                   `/members/me/boards`

  Create board            `POST`                  `/boards/`

  Fetch lists             `GET`                   `/boards/{boardId}/lists`

  Create list             `POST`                  `/lists`

  Archive list            `PUT`                   `/lists/{listId}/closed`

  Fetch cards             `GET`                   `/lists/{listId}/cards`

  Create card             `POST`                  `/cards`

  Delete card             `DELETE`                `/cards/{cardId}`

  Fetch checklists        `GET`                   `/cards/{cardId}/checklists`

  Create checklist        `POST`                  `/cards/{cardId}/checklists`

  Fetch checklist items   `GET`                   `/checklists/{checklistId}/checkItems`
  ----------------------------------------------------------------------------------------

Trello API requests generally require the API key and token to be
supplied as authentication parameters. Refer to the [Trello REST API
documentation](https://developer.atlassian.com/cloud/trello/rest/) for
endpoint parameters, response formats, and authorization details.

------------------------------------------------------------------------

## Development Notes

### Component-based architecture

The interface is divided into reusable components. This keeps
responsibilities separated and makes it easier to maintain and extend
individual parts of the application.

### Client-side routing

React Router handles navigation between the boards page and individual
board details pages without requiring a full browser reload.

### API communication

Axios is used for HTTP requests to the Trello REST API. API responses
provide the data displayed in the boards, lists, cards, and checklists.

### Styling and UI

Tailwind CSS is used for layout, styling, and responsive design. Ant
Design provides ready-made interface components for interactive features
such as modals and controls.

------------------------------------------------------------------------

## Troubleshooting

### The boards are not loading

-   Check that the API key and token are present in `.env`.
-   Confirm that the credentials are valid.
-   Check the browser's developer console and Network tab for API
    errors.
-   Restart the Vite server after changing environment variables.

### Trello returns an authorization error

-   Verify that the API key and token are correct.
-   Check that the token has the required permissions.
-   Generate a new token if the existing one has expired or been
    revoked.

### Environment variables are undefined

-   Confirm that `.env` is in the project root, alongside
    `package.json`.
-   Ensure the variable names begin with `VITE_`.
-   Restart the development server after editing `.env`.

### Dependencies or development server are not working

Try reinstalling the dependencies:

``` bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

------------------------------------------------------------------------

## Author

**Prateek Raj Gupta**

-   Github: [RajPrateekGupta](https://github.com/raj-prateek-gupta)

------------------------------------------------------------------------

## Acknowledgements

-   [Trello REST
    API](https://developer.atlassian.com/cloud/trello/rest/)
-   [React](https://react.dev/)
-   [Vite](https://vite.dev/)
-   [Tailwind CSS](https://tailwindcss.com/)
-   [Ant Design](https://ant.design/)
