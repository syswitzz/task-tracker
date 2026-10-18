## BACKEND FLOW

                    LOGIN
                      │
                      ▼
            email + password
                      │
                      ▼
          URLSearchParams()
                      │
                      ▼
       application/x-www-form-urlencoded
                      │
                      ▼
              FastAPI /token
                      │
                      ▼
        OAuth2PasswordRequestForm
                      │
               ┌──────┴──────┐
               ▼             ▼
           username       password
               │             │
               ▼             ▼
            Find User     Verify hash
               │             │
               └──────┬──────┘
                      ▼
                 ✅ Valid
                      │
                      ▼
                  Create JWT
                      │
                      ▼
               🎟️ ACCESS TOKEN
                      │
                      ▼
                  FRONTEND
                      │
                      │
              POST /tasks
                      │
       Authorization: Bearer JWT
                      │
                      ▼
            OAuth2PasswordBearer
                      │
                      ▼
                 Extract JWT
                      │
                      ▼
             get_current_user()
                      │
                      ▼
             verify_access_token()
                      │
                      ▼
                sub = user_id
                      │
                      ▼
                 Database
                      │
                      ▼
                 models.User
                      │
                      ▼
                CurrentUser
                      │
                      ▼
                Create Task


**URLSearchParams** - Packs username/password in the right format
**OAuth2PasswordRequestForm** - Unpacks that login form in FastAPI
**OAuth2PasswordBearer** - Takes the JWT out of later requests
**CurrentUser** - Gives your endpoint the logged-in user


## FRONTEND FLOW 

            LOGIN
              │
              ▼
      User submits form
              │
              ▼
       JavaScript fetch()
              │
              │ email + password
              ▼
       POST /users/token
              │
              ▼
        FastAPI verifies
              │
              ▼
         JWT generated
              │
              ▼
      JSON response returned
              │
              ▼
   JavaScript receives response
              │
              ▼
localStorage.setItem("access_token", token)
              │
              │
              ▼
         🎟️ TOKEN STORED
              │
              │
     User creates a task
              │
              ▼
   token = localStorage.getItem(...)
              │
              ▼
       POST /tasks
              │
              │ Authorization:
              │ Bearer <token>
              ▼
            FastAPI
              │
              ▼
     OAuth2PasswordBearer
              │
              ▼
     get_current_user()
              │
              ▼
       verify JWT
              │
              ▼
         user_id = 42
              │
              ▼
       fetch User #42
              │
              ▼
        current_user
              │
              ▼
        create task
              │
              ▼
       owner_id = 42