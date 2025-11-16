const API_BASE = 'http://localhost:3000/api/standings';

export async function fetchLeagues() {
    try {
        const response = await fetch(`${API_BASE}/leagues`);
        const data = await response.json();
        if (!data.success) {
            throw new Error('Failed to fetch leagues');
        }
        return data.data.leagues;
    } catch (error) {
        console.error('Error fetching leagues:', error);
        throw error;
    }
}

/**
 * @param {any[]} leagues
 * @param {string} season
 * @param {number} showTeamsPerLeague
 */
export async function fetchStandings(leagues, season, showTeamsPerLeague) {
    try {
        const requestBody = {
            leagues: leagues,
            showTeamsPerLeague: showTeamsPerLeague,
            season: season
        };

        console.log('Fetching standings with:', requestBody);

        const response = await fetch(`${API_BASE}/combined`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody)
        });

        console.log('Response status:', response.status);

        const data = await response.json();
        console.log('Response data:', data);

        if (!data.success) {
            throw new Error('Failed to fetch standings');
        }

        const standings = data.data.standings || [];
        console.log('Extracted standings:', standings);

        return standings;
    } catch (error) {
        console.error('Error fetching standings:', error);
        throw error;
    }
}