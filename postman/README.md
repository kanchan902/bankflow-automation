# Restful Booker API Testing – Postman

## Project Overview

This project demonstrates manual REST API testing using Postman against the Restful-Booker demo API.

The objective is to validate API functionality, authentication, request and response data, and negative scenarios.

## Application Under Test

- **API:** Restful-Booker
- **Base URL:** https://restful-booker.herokuapp.com
- **Documentation:** https://restful-booker.herokuapp.com/apidoc/index.html

## Tools and Technologies

- Postman
- REST API
- HTTP methods: GET, POST, PUT, PATCH
- JSON
- JavaScript
- Git and GitHub

## Test Coverage

### Health Check
- Verify API availability.
- Validate response status and response time.

### Authentication
- Generate authentication token.
- Store token in an environment variable.
- Reuse token in authenticated requests.

### Booking – Create
- Create a new booking.
- Validate generated booking ID.
- Verify booking details.

### Booking – Read
- Retrieve all booking IDs.
- Retrieve booking details.
- Verify created booking using a dynamic ID.

### Booking – Update
- Perform full booking update using PUT.
- Perform partial booking update using PATCH.
- Validate updated and unchanged fields.

### Negative Scenarios
- Invalid booking ID.
- Invalid authentication credentials.
- Missing required booking field.

## Postman Testing Features

- Automated response assertions.
- Status code validation.
- JSON response validation.
- Data type validation.
- Environment variables.
- Dynamic booking ID extraction.
- Authentication token management.
- API request chaining.

## Observed Negative Test Results

| Scenario | Observed result |
|---|---|
| Invalid booking ID | 404 Not Found |
| Invalid authentication | 200 OK – Bad credentials |
| Missing firstname | 500 Internal Server Error |

**Observation:** The missing-firstname scenario resulted in HTTP 500. This may indicate an input-validation weakness in the demo API.

## How to Run the Tests

1. Import the Postman collection JSON file.
2. Import the Postman environment JSON file.
3. Select the `Restful Booker - QA` environment.
4. Set the `baseUrl` variable to `https://restful-booker.herokuapp.com`.
5. Run the authentication request.
6. Execute the booking requests in sequence.
7. Review the Test Results tab.

## Learning Outcomes

- Manual REST API testing.
- HTTP methods and status codes.
- Authentication and token handling.
- Request and response validation.
- Positive and negative testing.
- Dynamic variables and API chaining.
- JavaScript assertions in Postman.

## Future Enhancements

- Expand negative test coverage.
- Add data-driven testing.
- Run collections using Newman.
- Integrate API tests with GitHub Actions.
- Recreate API tests using Playwright and TypeScript.

**Project Type:** Manual API Testing  
**Testing Tool:** Postman  
**API:** Restful-Booker Demo API
