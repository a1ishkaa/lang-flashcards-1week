# Assignment 1 - Server-Side Programming Fundamentals with Node.js

## Student Information

Name: Alisher Eskermes  
Group: [YOUR GROUP]  
Project idea: Language Flashcards (WT2 Project Ideas, no. 20)

## How to Run

```
npm start
```

Open http://localhost:3000 in the browser. Run the command from the project folder.

# Part 1 - Project Setup and Data Management

## Task 0 - Project Setup

I initialized the Node.js project with npm init, enabled ES modules with "type": "module" and added the start and dev scripts to package.json.

![Project Setup](screenshots/01-package-json.png)

## Task 1 - Project Structure

I created the project folders and split the code into separate ES modules: router, storage, validator, http-utils and logger. The server.js file only creates the server and connects the modules.

## Task 2 - JSON Data

I created a JSON file with ten flashcards. Every card has a unique id, a word, a translation, a language, a level, a learned status, a number of reviews and an example sentence. The data contains strings, booleans and numbers.

![Cards Dataset](screenshots/02-cards-dataset.png)

# Part 2 - Backend Development

## Task 3 - Storage Module

I implemented asynchronous functions with node:fs/promises to read all cards, find a card by id and add a new card to the JSON file. If the data file does not exist, it is created with an empty array. If the file contains invalid JSON, an error is thrown and the server returns 500.

## Task 4 - HTTP Server

I created an HTTP server with the built-in node:http module. It listens on process.env.PORT or on port 3000 and prints the server URL in the terminal.

## Task 5 - API Routes

I implemented routing by hand with the request method and the URL path. The server returns the page and static files, all cards, cards filtered by language, one card by id, and creates new cards with POST.

![Get All Cards](screenshots/03-api-get-all-cards.png)

![Filter Cards](screenshots/04-api-filter-by-language.png)

![POST Request](screenshots/05-api-post-success.png)

## Task 6 - Data Validation

I read the request body from the stream, parsed the JSON and validated the card data before saving. The id is generated on the server with crypto.randomUUID().

![Invalid Card Data](screenshots/06-api-invalid-card-data.png)

![Invalid JSON](screenshots/07-api-invalid-json.png)

# Part 3 - Frontend and Error Handling

## Task 7 - Frontend Development

I created a web page with HTML, CSS and JavaScript that shows the cards, filters them by language and adds new cards with fetch() without reloading the page. Error messages from the server are shown on the page.

![Frontend](screenshots/08-frontend-all-cards.png)

![Add New Card](screenshots/09-frontend-add-card.png)

## Task 8 - Request Logging

I created a logger module that writes the time, HTTP method, URL, status code and duration of every request to the terminal and to logs/requests.log.

![Server Logs](screenshots/10-server-and-terminal-logs.png)

![Requests Log File](screenshots/11-requests-log-file.png)

## Task 9 - Error Handling and API Testing

I wrapped the request handling in try...catch so that unexpected errors return 500 without details. I added JSON errors for invalid JSON, invalid data, unknown id, wrong HTTP method (405 with the Allow header) and unknown routes, and tested them in Postman.

![Card Not Found](screenshots/12-api-card-not-found.png)

![Method Not Allowed](screenshots/13-api-method-not-allowed.png)

## AI Usage Statement

I used Claude as an AI assistant for help with the readme and explanations. I reviewed and tested the project myself and I can explain how each part works.