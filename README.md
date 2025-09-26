# Healthcare Management System

A comprehensive full-stack healthcare management system built with Django REST Framework backend and React frontend. This system allows healthcare administrators to manage patients, doctors, and their mappings efficiently.

## Features

### Backend (Django REST API)
- **User Authentication**: JWT-based authentication system
- **Patient Management**: CRUD operations for patient records
- **Doctor Management**: CRUD operations for doctor records
- **Mapping System**: Assign patients to doctors with relationship types
- **Search & Filter**: Advanced search and filtering capabilities
- **RESTful API**: Well-structured API endpoints

### Frontend (React)
- **Modern UI**: Material-UI components with beautiful design
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Authentication Flow**: Login, register, and protected routes
- **Dashboard**: Overview of patients, doctors, and mappings
- **CRUD Operations**: Full create, read, update, delete functionality
- **Search & Filter**: Real-time search and filtering
- **Animations**: Smooth transitions and hover effects

## Technology Stack

### Backend
- **Django 5.2.6**: Python web framework
- **Django REST Framework**: API development
- **Simple JWT**: Authentication
- **PostgreSQL**: Database (configurable)
- **Pillow**: Image handling

### Frontend
- **React 18**: Frontend framework
- **Material-UI**: UI component library
- **React Router**: Client-side routing
- **Axios**: HTTP client
- **Emotion**: Styling

## Project Structure

```
healthcare/
├── authentication/     # User authentication app
├── patients/          # Patient management app
├── doctors/           # Doctor management app
├── mappings/          # Patient-doctor mapping app
├── healthcare/        # Main Django project settings
└── manage.py

healthcare-frontend/
├── src/
│   ├── components/    # React components
│   ├── services/      # API services
│   ├── App.js         # Main app component
│   └── index.js       # Entry point
└── public/
```

## Installation & Setup

### Prerequisites
- Python 3.8+
- Node.js 16+
- PostgreSQL (optional, SQLite by default)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd healthcare
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv env
   source env/bin/activate  # On Windows: env\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run migrations:**
   ```bash
   python manage.py migrate
   ```

5. **Create superuser (optional):**
   ```bash
   python manage.py createsuperuser
   ```

6. **Run the server:**
   ```bash
   python manage.py runserver
   ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd healthcare-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register/` - User registration
- `POST /api/auth/login/` - User login
- `POST /api/auth/logout/` - User logout

### Patients
- `GET /api/patients/` - List all patients
- `POST /api/patients/` - Create new patient
- `GET /api/patients/{id}/` - Get patient details
- `PUT /api/patients/{id}/` - Update patient
- `DELETE /api/patients/{id}/` - Delete patient
- `GET /api/patients/search/?q={query}` - Search patients

### Doctors
- `GET /api/doctors/` - List all doctors
- `POST /api/doctors/` - Create new doctor
- `GET /api/doctors/{id}/` - Get doctor details
- `PUT /api/doctors/{id}/` - Update doctor
- `DELETE /api/doctors/{id}/` - Delete doctor
- `GET /api/doctors/search/?q={query}&specialization={spec}` - Search doctors

### Mappings
- `GET /api/mappings/` - List all mappings
- `POST /api/mappings/` - Create new mapping
- `GET /api/mappings/{id}/` - Get mapping details
- `PUT /api/mappings/{id}/` - Update mapping
- `DELETE /api/mappings/{id}/` - Delete mapping

## Usage

### User Registration
1. Navigate to the registration page
2. Fill in your details (name, email, phone, etc.)
3. Submit the form to create your account

### Login
1. Navigate to the login page
2. Enter your username and password
3. Click "Sign In" to access the dashboard

### Dashboard
- View overview statistics
- Quick access to add patients, doctors, or mappings
- Navigate to different sections

### Managing Patients
- View all patients in a card layout
- Search patients by name or phone number
- Add new patients with detailed information
- Edit existing patient records
- Delete patients when necessary

### Managing Doctors
- View all doctors with their specializations
- Filter doctors by specialization
- Add new doctors with professional details
- Edit doctor information
- Delete doctors from the system

### Managing Mappings
- View all patient-doctor relationships
- Create new mappings between patients and doctors
- Specify relationship types and priority levels
- Edit existing mappings
- Delete mappings when relationships change

## Features in Detail

### Patient Management
- Personal information (name, email, phone, address)
- Medical information (blood type, height, weight)
- Emergency contacts
- Medical history and allergies
- Current medications

### Doctor Management
- Professional information (specialization, license)
- Experience and consultation fees
- Availability schedules
- Education and certifications
- Contact information

### Mapping System
- Relationship types (Primary Care, Specialist, etc.)
- Priority levels (Low, Medium, High, Urgent)
- Notes and additional information
- Active/inactive status tracking

## Security Features

- JWT-based authentication
- Password hashing
- Protected routes
- CSRF protection
- Input validation
- SQL injection prevention

## Customization

### Adding New Fields
1. Update the Django model in the appropriate app
2. Create and run migrations
3. Update the serializer
4. Update the React form component
5. Update the service functions

### Styling
- Modify `App.css` for global styles
- Use Material-UI theme customization
- Add custom CSS classes to components

### API Extensions
- Add new endpoints in Django views
- Update URL patterns
- Create new service functions in React
- Add new components for the UI

## Deployment

### Backend Deployment
1. Set up production database
2. Configure environment variables
3. Run `python manage.py collectstatic`
4. Use a WSGI server like Gunicorn
5. Set up a reverse proxy (Nginx)

### Frontend Deployment
1. Run `npm run build`
2. Deploy the build folder to a web server
3. Configure routing for single-page application

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the API documentation

## Future Enhancements

- Appointment scheduling system
- Medical records management
- Prescription management
- Billing and insurance integration
- Reporting and analytics
- Mobile application
- Real-time notifications
- Video consultation features
