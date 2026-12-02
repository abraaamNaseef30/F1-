
const API = "https://api.jolpi.ca/ergast/f1";
const season = "2026";

// Get information from the API
async function getData(endpoint) {
    const response = await fetch(
        `${API}/${season}/${endpoint}/?limit=100`
    );

    if (!response.ok) {
        throw new Error("Unable to load API data");
    }

    const data = await response.json();
    return data.MRData;
}

// Display all Formula 1 teams
async function loadTeams() {
    const container = document.getElementById("teams");
    container.textContent = "Loading teams...";

    try {
        const data = await getData("constructors");
        const teams = data.ConstructorTable.Constructors;

        container.innerHTML = "";

        teams.forEach(team => {
            const card = document.createElement("button");
            card.className = "team-card";

            const name = document.createElement("h2");
            name.textContent = team.name;

            const nationality = document.createElement("p");
            nationality.textContent = team.nationality;

            card.append(name, nationality);

            card.addEventListener("click", () => {
                loadDrivers(team.constructorId, team.name);
            });

            container.appendChild(card);
        });

    } catch (error) {
        container.textContent = "Error loading teams.";
    }
}

// Display drivers from the selected team
async function loadDrivers(teamId, teamName) {
    document.getElementById("teams").hidden = true;
    document.getElementById("teamDetails").hidden = false;
    document.getElementById("teamName").textContent = teamName;

    const container = document.getElementById("drivers");
    container.textContent = "Loading drivers...";

    try {
        const data = await getData(
            `constructors/${teamId}/drivers`
        );

        const drivers = data.DriverTable.Drivers;
        container.innerHTML = "";

        drivers.forEach(driver => {
            const card = document.createElement("div");
            card.className = "driver-card";

            const name = document.createElement("h2");
            name.textContent =
                `${driver.givenName} ${driver.familyName}`;

            card.appendChild(name);

            const details = [
                `Driver Number: ${driver.permanentNumber || "N/A"}`,
                `Driver Code: ${driver.code || "N/A"}`,
                `Nationality: ${driver.nationality}`,
                `Date of Birth: ${driver.dateOfBirth}`,
                `Team: ${teamName}`
            ];

            details.forEach(detail => {
                const paragraph = document.createElement("p");
                paragraph.textContent = detail;
                card.appendChild(paragraph);
            });

            container.appendChild(card);
        });

        if (drivers.length === 0) {
            container.textContent = "No drivers available.";
        }

    } catch (error) {
        container.textContent = "Error loading drivers.";
    }
}

// Display championship standings
async function loadStandings(type) {
    const container = document.getElementById("standings");
    const status = document.getElementById("status");

    container.innerHTML = "";
    status.textContent = "Loading standings...";

    const isDriver = type === "drivers";

    document.getElementById("standingsTitle").textContent =
        isDriver ? "Driver Championship" : "Team Championship";

    try {
        const endpoint = isDriver
            ? "driverstandings"
            : "constructorstandings";

        const data = await getData(endpoint);
        const lists = data.StandingsTable.StandingsLists;

        if (!lists.length) {
            status.textContent = "Standings are not available.";
            return;
        }

        const standings = isDriver
            ? lists[0].DriverStandings
            : lists[0].ConstructorStandings;

        standings.forEach(item => {
            const name = isDriver
                ? `${item.Driver.givenName} ${item.Driver.familyName}`
                : item.Constructor.name;

            const row = document.createElement("tr");

            const values = [
                item.position,
                name,
                item.points,
                item.wins
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            container.appendChild(row);
        });

        status.textContent = "";

    } catch (error) {
        status.textContent = "Error loading standings.";
    }
}

// Start the teams page
if (document.getElementById("teams")) {
    loadTeams();

    document.getElementById("backButton")
        .addEventListener("click", () => {
            document.getElementById("teams").hidden = false;
            document.getElementById("teamDetails").hidden = true;
        });
}

// Start the championship page
if (document.getElementById("standings")) {
    loadStandings("drivers");

    document.getElementById("driverButton")
        .addEventListener("click", () => {
            loadStandings("drivers");
        });

    document.getElementById("teamButton")
        .addEventListener("click", () => {
            loadStandings("teams");
        });
}
