SIA PROJECT SETUP GUIDE
PREREQUISITES

Before running the project, make sure you have the following installed:

Visual Studio 2022 (Community or higher) – for the backend

Visual Studio Code – for the frontend

.NET SDK

Node.js and npm

Angular CLI

GETTING STARTED

Download the SIA project files.

If the file is a ZIP, extract it first.

BACKEND SETUP (ASP.NET Core)

Open the Backend project folder in Visual Studio 2022.

In Visual Studio:

Open the Package Manager Console and run:
Update-Package

This updates all NuGet dependencies.

Switch to Solution View to ensure the project runs using HTTPS.

Apply the latest database migrations by running:
Update-Database

Run the project. The backend API should now be running successfully.

FRONTEND SETUP (Angular)

Open the Frontend project folder in Visual Studio Code.

Open the terminal and install dependencies by running:
npm install

Start the Angular development server by running:
ng serve

Once running, open your browser and go to:
http://localhost:4200

PROJECT RUNNING SUCCESSFULLY

The backend should be running on HTTPS and the frontend on localhost:4200.

Adios!
