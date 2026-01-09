# Expense Tracker Application

This is a Spring Boot application for tracking expenses, created for an Internship project.

## Features
- Add, Edit, Delete Transactions (Expenses)
- Categorize Expenses
- View All Expenses
- Generate Reports (Filter by Category or Date Range)

## Technologies
- Java 17+ (Project is compatible with Java 24)
- Spring Boot 3.2.1
- Spring Data JPA (Hibernate)
- MySQL Database
- REST API

## Prerequisities
1.  **MySQL Database**: Ensure you have MySQL installed and running.
2.  **Database Setup**:
    - Create a database named `expense_tracker_db`.
    - Update the `src/main/resources/application.properties` file with your MySQL username and password.

## How to Run
### Using Maven
If you have Maven installed:
```bash
mvn spring-boot:run
```

### Using an IDE (IntelliJ / Eclipse)
1.  Open the project folder in your IDE.
2.  Import as a Maven Project.
3.  Run the `ExpenseTrackerApplication` class.

## API Endpoints
- **GET /api/expenses**: Get all expenses
- **GET /api/expenses/{id}**: Get expense by ID
- **POST /api/expenses**: Create a new expense
- **PUT /api/expenses/{id}**: Update an expense
- **DELETE /api/expenses/{id}**: Delete an expense
- **GET /api/expenses/category/{category}**: Get expenses by category
- **GET /api/expenses/report?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD**: Get expenses for a specific date range

## JSON Example for Creating Expense
```json
{
    "description": "Lunch",
    "amount": 15.50,
    "category": "Food",
    "date": "2023-10-27"
}
```
