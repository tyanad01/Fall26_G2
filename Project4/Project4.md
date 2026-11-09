# Project 4: Architecture

**Student:** Tyana Davis
**Product:** School System Website
**Group:** Group 2
**Sprint:** Sprint 4
**ScrumMaster:** Wanjun Hu

1. # Description of the Container
**Application Architecture**
The School System Website will use a cloud-based application architecture. Cloud-based software allows users to access an application and its services through the internet.
Three common software architecture templates are:
1. **Monolithic Architecture:** The application is developed as one combined system.
2. **Microservices Architecture:** The application is divided into smaller, independent services.
3. **Serverless Architecture:** Cloud services manage much of the server infrastructure.
For the School System Website, a containerized application is proposed to organize the application and its required software.

**Docker and Containers**
Docker is a platform used to package and run applications inside containers.
A Docker image is a template used to create a container. A Docker container is the running environment that contains the application and its required dependencies.
The Docker daemon is the background service that manages Docker images, containers, and other Docker resources.
**What Will Be Inside the Container?**
The planned application container will include:
* Application source files
* Frontend files
* Backend application files
* Required software dependencies
* Application configuration files
The database may run as a separate service or container. This allows the application to communicate with the database without placing all services into one container.

2. # Component and Necessary Files
**Assigned Component: Student Component**
The Student Component is responsible for managing student information in the School System Website.
The component will allow authorized users to:
* Add student records.
* View student information.
* Update student information.
* Delete student records.
* Search for student records.

**Necessary Files**
The following files are proposed for implementing the Student Component:
File	Purpose
student.html	Displays the student records interface
student.css	Styles the student interface
student.js	Handles student page interactions
studentRoutes.js	Defines student-related application routes
studentController.js	Handles student requests
studentModel.js	Handles communication with the Student database table
Dockerfile	Defines how the application image is built
docker-compose.yml	Defines the application and database services
These are proposed implementation files. Their names and locations should be adjusted to match the existing project structure.

3. # Structure of the Related Database Table
**Database Usage**
The School System Website will use a shared database for storing school information. A shared database allows authorized users and application services to access the same stored records.
The Student Component will use the Student table to store and retrieve student information.
**Student Table**
**Table Name:** Student
Column	Data Type	Description
student_id	INT	Unique student identification number
first_name	VARCHAR(50)	Student’s first name
last_name	VARCHAR(50)	Student’s last name
email	VARCHAR(100)	Student’s email address
phone	VARCHAR(20)	Student’s phone number
date_of_birth	DATE	Student’s date of birth
**Primary Key:** student_id
**Database Table SQL**
CREATE TABLE Student (
    student_id INT PRIMARY KEY,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    email VARCHAR(100),
    phone VARCHAR(20),
    date_of_birth DATE
);
The student_id field uniquely identifies each student. The other columns store basic student information.

**Conclusion**
The proposed architecture for the School System Website uses cloud-based software and Docker containers to organize the application. The Student Component will manage student records, while the shared database will store student information. This architecture provides a foundation for organizing and maintaining the website as the project develops.
