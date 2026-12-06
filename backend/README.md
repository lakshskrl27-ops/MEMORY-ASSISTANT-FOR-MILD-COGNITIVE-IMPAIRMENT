# Memory Assistant for MCI - MongoDB Backend Setup

## Overview
This is a complete Node.js/Express backend with MongoDB integration for the Memory Assistant for Mild Cognitive Impairment project. It replaces localStorage with a persistent database solution.

## Project Structure
```
backend/
├── server.js                 # Main server entry point
├── package.json             # Dependencies
├── .env.example             # Environment variables template
├── config/
│   └── database.js          # MongoDB connection
├── middleware/
│   └── auth.js              # JWT authentication
├── models/                  # MongoDB schemas
│   ├── User.js
│   ├── PatientProfile.js
│   ├── CaretakerProfile.js
│   ├── Reminder.js
│   ├── Medication.js
│   ├── Appointment.js
│   ├── Memory.js
│   ├── EmergencyContact.js
│   ├── Exercise.js
│   ├── Alert.js
│   └── Message.js
└── routes/                  # API endpoints
    ├── auth.js              # Authentication
    ├── patient.js           # Patient profile
    ├── caretaker.js         # Caretaker profile
    ├── reminders.js         # Reminders CRUD
    ├── medications.js       # Medications CRUD
    ├── appointments.js      # Appointments CRUD
    ├── memories.js          # Memories CRUD
    ├── emergencyContacts.js # Emergency contacts CRUD
    ├── exercise.js          # Exercise CRUD
    ├── alerts.js            # Alerts CRUD
    └── messages.js          # Messages CRUD
```

## Installation

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas cloud database)
- npm or yarn

### Step 1: Install MongoDB (Local)
**Windows:**
- Download from: https://www.mongodb.com/try/download/community
- Install MongoDB Community Server
- MongoDB will run as a service on `localhost:27017`

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu):**
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

### Step 2: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 3: Configure Environment Variables
```bash
# Copy the example file
cp .env.example .env

# Edit .env and update:
MONGODB_URI=mongodb://localhost:27017/mci-assistant
PORT=5000
JWT_SECRET=your_super_secret_key_change_this
NODE_ENV=development
```

## Running the Backend

### Development Mode (with auto-reload)
```bash
cd backend
npm run dev
```

### Production Mode
```bash
cd backend
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify` - Verify JWT token

### Patient Profile
- `GET /api/patient` - Get patient profile
- `PUT /api/patient` - Update patient profile

### Caretaker Profile
- `GET /api/caretaker` - Get caretaker profile
- `PUT /api/caretaker` - Update caretaker profile

### Reminders
- `GET /api/reminders` - Get all reminders
- `POST /api/reminders` - Create reminder
- `PUT /api/reminders/:id` - Update reminder
- `DELETE /api/reminders/:id` - Delete reminder

### Medications
- `GET /api/medications` - Get all medications
- `POST /api/medications` - Create medication
- `PUT /api/medications/:id` - Update medication
- `DELETE /api/medications/:id` - Delete medication

### Appointments
- `GET /api/appointments` - Get all appointments
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Delete appointment

### Memories
- `GET /api/memories` - Get all memories
- `POST /api/memories` - Create memory
- `PUT /api/memories/:id` - Update memory
- `DELETE /api/memories/:id` - Delete memory

### Emergency Contacts
- `GET /api/emergency-contacts` - Get all emergency contacts
- `POST /api/emergency-contacts` - Create emergency contact
- `PUT /api/emergency-contacts/:id` - Update emergency contact
- `DELETE /api/emergency-contacts/:id` - Delete emergency contact

### Exercises
- `GET /api/exercise` - Get all exercises
- `POST /api/exercise` - Create exercise
- `PUT /api/exercise/:id` - Update exercise
- `DELETE /api/exercise/:id` - Delete exercise

### Alerts
- `GET /api/alerts` - Get all alerts
- `POST /api/alerts` - Create alert
- `PUT /api/alerts/:id` - Update alert
- `DELETE /api/alerts/:id` - Delete alert

### Messages
- `GET /api/messages` - Get all messages
- `POST /api/messages` - Create message
- `PUT /api/messages/:id` - Update message
- `DELETE /api/messages/:id` - Delete message

## Authentication

All endpoints (except `/auth/*`) require JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

Token is obtained from login or register endpoint.

## Using MongoDB Atlas (Cloud Database)

Instead of local MongoDB, you can use MongoDB Atlas cloud service:

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Update `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mci-assistant?retryWrites=true&w=majority
```

## Frontend Integration

Update your React frontend to use the API instead of localStorage:

### Example: Fetching Reminders
```javascript
const fetchReminders = async () => {
  const token = localStorage.getItem('authToken');
  const response = await fetch('http://localhost:5000/api/reminders', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  const reminders = await response.json();
  setReminders(reminders);
};
```

### Example: Creating a Reminder
```javascript
const createReminder = async (reminderData) => {
  const token = localStorage.getItem('authToken');
  const response = await fetch('http://localhost:5000/api/reminders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(reminderData)
  });
  return await response.json();
};
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `sudo systemctl status mongodb` (Linux) or check Services (Windows)
- Check MONGODB_URI in .env file
- Verify MongoDB port 27017 is accessible

### Port Already in Use
- Change PORT in .env file
- Or kill process using port 5000: `lsof -ti:5000 | xargs kill -9` (macOS/Linux)

### JWT Token Errors
- Ensure JWT_SECRET is set in .env
- Make sure token is passed in Authorization header correctly

## Next Steps

1. Update frontend AppContext.jsx to call backend API instead of localStorage
2. Add error handling and loading states
3. Implement data migration from localStorage to MongoDB
4. Add input validation using express-validator
5. Deploy backend (Heroku, Railway, AWS, etc.)

## Security Notes

⚠️ **Important for Production:**
- Change JWT_SECRET to a strong random string
- Use environment variables for all sensitive data
- Add rate limiting
- Add request validation
- Use HTTPS in production
- Add CORS restrictions
- Add input sanitization
- Hash passwords securely (already using bcryptjs)

## Support

For issues or questions, refer to:
- MongoDB Documentation: https://docs.mongodb.com
- Express Documentation: https://expressjs.com
- JWT Documentation: https://jwt.io
