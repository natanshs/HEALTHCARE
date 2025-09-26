# Task: Fix Login Failure (400 Bad Request)

## Steps to Complete:

- [x] Step 1: Update `healthcare/authentication/serializers.py` to use 'username' CharField in LoginSerializer and manually validate user by username (bypassing default authenticate due to USERNAME_FIELD='email').
- [x] Step 2: Update `healthcare/authentication/views.py` to nest tokens in login response and add refresh token check in logout.
- [x] Step 3: Update `healthcare-frontend/src/components/Login.js` to use 'username' field, label "Username", and handle detailed error messages.
- [ ] Step 4: Test the changes by running the backend and frontend, attempting login with username "natanshs" and the matching password from signup.
- [ ] Step 5: Verify logout works without 400 error.

Progress: Fixed authentication logic for username lookup. Ready for re-testing.
