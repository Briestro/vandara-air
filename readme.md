# Technical Specifications Document

## 1. Title Page
- **Project Name**: Vandara Air
- **Version**: 1.0
- **Date**: May 02, 2026
- **Author(s)**: 
  - Catindig, Jesiah A.
  - Lumbera, Daimler Chrysler N.
  - Roque, Bryan Kelly V.
  - Rosell, Nathaniel B.

## 2. Table of Contents
1. [Introduction](#3-introduction)
2. [Overall Description](#4-overall-description)
3. [Visual Mockup Reference](#5-visual-mockup-reference)
4. [Features](#6-features)
5. [Functional Requirements](#7-functional-requirements)
6. [Non-Functional Requirements](#8-non-functional-requirements)
7. [Data Requirements](#9-data-requirements)
8. [External Interface Requirements](#10-external-interface-requirements)
9. [Glossary](#11-glossary)
10. [Appendices](#12-appendices)

## 3. Introduction
- **Purpose**: This application is designed to make booking flights simple and convenient. It gives users an easy way to search for flights, compare different options, choose what works best for them, and book tickets securely, all in one place.
- **Scope**:
  - The Application will:
    - Allow users to search for available flights based on destination, date, and number of passengers
    - Enable users to book flights and enter passenger details
    - Provide secure payment processing
    - Allow users to view and manage their bookings
  - The Application will not:
    - Handle airline operations such as flight scheduling or aircraft management 
    - Provide real-time integration with all global airline systems (unless APIs are added later) 
    - Include advanced features like loyalty programs (in basic version)
- **Definitions, Acronyms, and Abbreviations**:
  - API – Application Programming Interface
  - UI – User Interface
  - UX – User Experience
  - CRUD – Create, Read, Update, Delete
  - JWT – JSON Web Token (used for authentication)
  - DB – Database
- **References**: None for now.

## 4. Overall Description
- **Product Perspective**: Vandara Air Web Application works as an independent web platform, but it can connect with external services like payment systems and flight data providers. In essence, it serves as a bridge between users and airline information, bringing everything together in a smooth, user-friendly experience.
- **Product Functions**:
  - User registration and authentication
  - Flight search and filtering
  - Flight selection and booking
  - Payment processing
  - Booking confirmation and management
  - Admin management for flights and bookings
- **User Classes and Characteristics**:
  - Guest Users:
    - Can search for flights
    - Limited access (cannot book without account)
  - Registered Users:
    - Can book flights
    - Manage personal bookings
    - Moderate technical knowledge expected
  - Admin Users:
    - Manage flights and bookings
    - Access system dashboard
    - Higher level of system understanding required
- **Operating Environment**:
  - Client: Web browser (Chrome, Edge, Firefox)
  - Server: Node.js with Express.js Backend, MongoDB Database
- **Assumptions and Dependencies**:
  - Users have stable internet access
  - Payment gateways are available and functioning
  - Flight data is either manually managed or provided via API
  - The system depends on:
    - Node.js runtime
    - MongoDB database
    - External APIs (if integrated)

## 5. Visual Mockup Reference
![wireframe](VMR/FigmaWireframe.png)
![Mockup](VMR/WebsiteMockup.png)
- Figma Link: https://www.figma.com/design/zb4Q34s315kIQKOonr2Gth/Vandara-Air-Wireframe-and-Mockup?node-id=0-1&t=2yW9hpAUCYzEqa7t-1

## 6. Features
- **Flight Search & Filtering**: Search flights by origin, destination, date, and passenger count; sort and filter by price, duration, and stops.
- **Flight Details**: View flight schedules, aircraft information, and seat availability.
- **Booking Flow**: Select flight, enter passenger information, calculate total price, and confirm booking.
- **Passenger Management**: Add/remove passengers within a booking and validate passenger details (passport numbers, names).
- **User Authentication**: Register, login, and session management using JWT for authenticated actions.
- **Admin Dashboard**: CRUD operations for flights, flight instances, airports, and bookings.
- **Booking Management**: View booking details, update passengers, and view payment/confirmation status.
- **Responsive UI**: Mobile-first, responsive layouts for search, booking, and admin pages.
- **API-driven Backend**: RESTful API endpoints for frontend consumption and third-party integrations.

## 7. Functional Requirements
### Use Cases

- **Search Flights**:
  - **Title**: Search available flights
  - **Description**: A user searches for available flights using origin, destination, date, and passenger count.
  - **Actors**: Guest user, Registered user
  - **Preconditions**: User provides valid search criteria.
  - **Postconditions**: Matching flights are returned and presented for selection.
  - **Main Flow**: User inputs search criteria → system queries flights collection → results displayed with filters.
  - **Alternate Flows**: No results found → show suggestions or alternate dates.

- **Book Flight**:
  - **Title**: Create a booking
  - **Description**: A registered user (or guest with required details) selects a flight, enters passenger info, and confirms booking.
  - **Actors**: Registered user, Guest user
  - **Preconditions**: Flight is available and seats remain.
  - **Postconditions**: Booking record is created; total price is recorded; booking ID returned.
  - **Main Flow**: Select flight → enter passenger(s) → review price → confirm booking → booking created.
  - **Alternate Flows**: Payment or validation failure → show error and allow retry.

- **Manage Bookings (User)**:
  - **Title**: View and manage user bookings
  - **Description**: Users view booking details and passenger information.
  - **Actors**: Registered user
  - **Preconditions**: User is authenticated.
  - **Postconditions**: User sees booking data and can request updates where allowed.
  - **Main Flow**: User navigates to bookings → selects booking → details shown.

- **Admin: Manage Flights & Bookings**:
  - **Title**: Admin CRUD operations
  - **Description**: Admins create, update, and remove flights, flight instances, and bookings.
  - **Actors**: Admin user
  - **Preconditions**: Admin has valid credentials and permissions.
  - **Postconditions**: Backend data updated accordingly.

### System Features

- **Flight Search API**:
  - **Description**: REST endpoint to query flights by criteria
  - **Priority**: High
  - **Inputs**: origin, destination, date, passengers
  - **Processing**: Query flight instances, apply filters
  - **Outputs**: List of matching flights with pricing
  - **Error Handling**: Return 400 for invalid input, 500 for server errors

- **Booking Creation**:
  - **Description**: Create booking and calculate totals
  - **Priority**: High
  - **Inputs**: flightId, passengers[], contact info
  - **Processing**: Validate passenger data, calculate totalPrice, persist booking
  - **Outputs**: Booking record with bookingId
  - **Error Handling**: Validation errors (422), database errors (500)

- **Passenger Management**:
  - **Description**: Add/remove passenger records linked to a booking
  - **Priority**: Medium
  - **Inputs**: bookingId, passengers[]
  - **Processing**: Validate and upsert passenger documents
  - **Outputs**: Updated booking with passenger list
  - **Error Handling**: 404 if booking missing; 422 for invalid passenger data

## 8. Non-Functional Requirements
 - **Performance**: API responses for search and booking endpoints should be under 300ms under normal load; database indexes exist on common query fields (origin, destination, date).
 - **Scalability**: Backend should scale horizontally; stateless API servers with MongoDB as the central data store.
 - **Security**: All traffic must use HTTPS; authentication via JWT; sensitive fields (payment) are not stored in plaintext; input validation and sanitization to prevent injection attacks.
 - **Usability**: Responsive design across devices; form validation with inline errors; clear booking flows and confirmations.
 - **Reliability & Availability**: Daily backups for DB; 99.5% uptime target for core services; retry mechanisms for transient failures.
 - **Maintainability & Supportability**: Centralized logging (e.g., Winston), structured error responses, API documentation (Swagger/OpenAPI), and automated tests for critical flows.

## 9. Data Requirements
![ERD](ERD/ERD.jpg)
- A user creates a booking, selects passengers, and reserves flights. Each reservation generates tickets, where each ticket assigns a passenger to a specific seat on a scheduled flight. The booking is then finalized through a payment.

## 10. External Interface Requirements
 - **User Interfaces**:
   - Web SPA built with Vue 3. Key pages/components:
     - `FlightSearch` — search form and results list
     - `Booking` — passenger entry and booking confirmation
     - `BookingDetail` / `Passenger` — view and manage bookings
     - Admin components: `AdminFlights`, `AdminFlightInstances`, `AdminAirports`

 - **API Interfaces** (examples):
   - `GET /flights?origin=&destination=&date=&passengers=` — search flights
   - `GET /flights/:id` — flight details
   - `POST /bookings/create-booking` — create new booking (body: flightId, totalPrice)
   - `POST /bookings/:id/passengers` — add passengers to booking
   - `GET /bookings/:id` — retrieve booking details
   - `POST /auth/login`, `POST /auth/register` — authentication

 - **Hardware Interfaces**:
   - None required for the current baseline; all client interactions are via standard web browsers.

 - **Software Interfaces**:
   - Backend: Node.js + Express.js
   - Database: MongoDB
   - Optional integrations: Payment gateway (Stripe/PayPal), Email service (SendGrid)

## 11. Glossary
 - **API**: Application Programming Interface — endpoints provided by the backend.
 - **Booking**: A reservation record that links a flight instance with one or more passengers and records payment/total price.
 - **FlightInstance**: A scheduled occurrence of a flight (date/time, aircraft, capacity).
 - **Passenger**: A traveler attached to a booking, including identifying information (name, passport).
 - **JWT**: JSON Web Token used for authentication and session management.
 - **CRUD**: Create, Read, Update, Delete operations performed on resources.
 - **ERD**: Entity Relationship Diagram describing database schema relationships.
 - **Admin**: Administrative user role with elevated permissions to manage flights and bookings.

## 12. Appendices
- **Supporting Information**: Add any additional information here.
- **Revision History**: Record any changes made to the document with dates and descriptions.
