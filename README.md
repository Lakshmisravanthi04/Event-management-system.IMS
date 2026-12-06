# Event Management System

##  Project Overview

The **Event Management System** is a web-based application developed to simplify event creation, event browsing, and participant registration.

It provides two main portals:
- **Participant Portal:** Participants can view available events and register for them.
- **Organizer Portal:** Organizers can create new events and monitor participant registrations.

The application uses MongoDB to store event and registration information.

##  Features

### Participant Portal
- View available events.
- Check event details such as name, category, date, venue, and capacity.
- Register for an event.
- Submit participant details, including name, email, and phone number.
- Receive registration confirmation.

### Organizer Portal
- Create new events.
- Enter event details such as event name, category, date, venue, capacity, and organizer name.
- View participant registration reports.
- Monitor registrations through a dashboard table.

##  Technologies Used

| Technology | Purpose |

| HTML5 | Web page structure |
| CSS3 | Styling and layout |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Backend server and API |
| MongoDB | Database |
| MongoDB Node.js Driver | Database connectivity |
### 4. Configure Environment Variables

Create a `.env` file inside the `backend` folder.

Add the following configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string. Do not upload your actual `.env` file or database credentials to GitHub.

### 5. Start the Application

```bash
npm start
```

### 6. Open the Application

Open the following URL in your browser:

```text
http://localhost:5000
```
## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/test` | Check backend status |
| GET | `/api/events` | Retrieve all events |
| POST | `/api/events` | Create a new event |
| GET | `/api/registrations` | Retrieve registrations |
| POST | `/api/registrations` | Register a participant |

##  Database

The project uses MongoDB with the database name:

`event_managment`

Collections:
- `events` – Stores event information.
- `registrations` – Stores participant registration details.

##  Project Objectives

- Simplify event creation and management.
- Make event information accessible to participants.
- Provide an easy event registration process.
- Maintain participant registration records.
- Improve the organization of event-related information.

##  Future Enhancements

- User authentication and role-based access.
- Event search and filtering.
- Registration capacity validation.
- Email notifications.
- Event cancellation and editing.
- Advanced registration analytics.

##  Project Information

**Project Name:** Event Management System  
**Domain:** Web Development  
**Project Type:** Academic / College Project

---

⭐ If you find this project useful, feel free to explore the source code and its features.
