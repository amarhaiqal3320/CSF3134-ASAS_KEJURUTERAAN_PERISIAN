Pseudocode files go here

START
    DISPLAY "UMT Snap & Fix Login Screen"
    INPUT  umtEmail, password
    IF umtEmail IS EMPTY OR password IS EMPTY THEN
        DISPLAY "Error: Email and password are required."
        RETURN
    ENDIF
    userRecord <- QUERY Users WHERE email = umtEmail
    IF userRecord IS FOUND AND VERIFY_HASH(password, userRecord/passwordHash) IS TRUE THEN
        CREATE activeSession FOR userRecord.userId
        IF userRecord.role == "Student" OR userRecord.role == "Staff" THEN
            REDIRECT TO ReporterHomeDashboard
        ELSE IF userRecord.role == "Admin" THEN
            REDIRECT TO SafetyAdminDashboard
        ELSE IF userRecord.role == "Maintenance" THEN
            REDIRECT TO MaintenanceTaskDashboard
        ENDIF
    ELSE
        DISPLAY "Error: Invalid UMT credentials. Please try again."
    ENDIF
END