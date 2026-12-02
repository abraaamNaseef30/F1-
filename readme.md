# Formula 1 API Project

## Project Overview

My project is a Formula 1 website that allows users to explore F1 teams, drivers, and championship standings. 

The purpose of my website is to make it easier for users to find Formula 1 information in one place. The website uses the Jolpica-F1 API to collect and display racing information.

## Website Features

### Teams and Drivers Page

- Displays Formula 1 teams for the 2026 season.
- Allows users to click on a team to view its drivers.
- Displays driver names, numbers, nationalities, and dates of birth.
- Displays team names and nationalities.
- Allows users to return to the main teams page.

### Championship Standings Page

- Displays driver championship standings.
- Displays team championship standings.
- Shows championship positions, total points, and race wins.
- Allows users to switch between driver and team standings.

## How to Use the Website

1. Open the Formula 1 website: https://abraaamnaseef30.github.io/F1-/ 
2. Select a team from the main page.
3. View the drivers and their information.
4. Click the Back to Teams button to return to the main page.
5. Select Championship Standings from the navigation menu.
6. Choose between Driver Standings and Team Standings to view championship positions, points, and wins.

## API Information

The API I used for this project is called Jolpica-F1. It provides Formula 1 information, including drivers, teams, race results, and championship standings.

**API Name:** Jolpica-F1

**Base URL:** https://api.jolpi.ca/ergast/f1/

**API Documentation:** https://github.com/jolpica/jolpica-f1

**Data Format:** JSON

**Request Method:** GET

## API Endpoints Used

| Endpoint | Purpose |
|---|---|
| `/2026/constructors/` | Retrieves all Formula 1 teams. |
| `/2026/constructors/{teamId}/drivers/` | Retrieves drivers from a selected team. |
| `/2026/driverstandings/` | Retrieves driver championship positions, points, and wins. |
| `/2026/constructorstandings/` | Retrieves team championship positions, points, and wins. |

For example, the following endpoint retrieves Ferrari's drivers for the 2026 season:

https://api.jolpi.ca/ergast/f1/2026/constructors/ferrari/drivers/

## API Authentication

The public Jolpica-F1 API endpoints used in this project do not require an API key, username, or password.


## Sources

- Jolpica-F1 API: https://api.jolpi.ca/ergast/f1/
- Jolpica-F1 Documentation: https://github.com/jolpica/jolpica-f1
- GitHub Pages: https://pages.github.com/
