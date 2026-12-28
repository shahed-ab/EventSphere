# EventSphere
A responsive event discovery website: browse, search, filter and request a place.

## Features
- Home page with featured events
- Event list with keyword search and category, city and date filters
- Event detail view and validated registration form
- Empty state and responsive layout

## Technologies
HTML5, CSS3, JavaScript (no frameworks or dependencies)

## Run it
1. Download or clone this repository.
2. Open `index.html` in a modern browser. No installation or configuration is needed.

## Files
- `index.html`: page structure
- `style.css`: styling and responsive layout
- `data.js`: fictional sample events
- `script.js`: routing, filtering and validation

## Limitations
- Front end only: registration requests are not sent or saved.
- Sample events are fixed in `data.js`; past events are not hidden automatically.

## Screenshots
<img width="1906" height="935" alt="image" src="https://github.com/user-attachments/assets/e9e675a5-1280-4100-ae58-7186909e9509" />
<img width="1876" height="937" alt="image" src="https://github.com/user-attachments/assets/98775b2f-393d-4ce0-89db-f52e5ed77f57" />
<img width="1908" height="959" alt="image" src="https://github.com/user-attachments/assets/a80ab06f-ae17-4192-91b3-edaac11a9a27" />


## My explanation and decisions
I used plain HTML, CSS and JavaScript because this small site does not need a framework. The event data is kept in data.js, separate from the logic, so events can be changed in one place. Search and filters work together: an event is shown only if it matches every selected option. The form checks each field, shows an error beside any invalid one and does not send or save data. The card grid adjusts its number of columns to fit the screen width.
