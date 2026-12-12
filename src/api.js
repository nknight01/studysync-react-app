// Backend API configuration
const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:3000";

// Send requests to the StudySync backend
export async function apiRequest(
    endpoint,
    method = "GET",
    body = null,
    token = null
) {
    const headers = {
        "Content-Type": "application/json"
    };

    // Include authentication token when required
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const options = {
        method,
        headers
    };

    if (body !== null) {
        options.body = JSON.stringify(body);
    }

    let response;

    try {
        response = await fetch(`${API_URL}${endpoint}`, options);
    } catch (error) {
        throw new Error(
            "Unable to connect to StudySync. Please try again."
        );
    }

    const data = await response.json().catch(() => null);

    // Handle unsuccessful requests
    if (!response.ok) {
        const error = new Error(
            data?.error || "Something went wrong."
        );

        error.status = response.status;
        throw error;
    }

    return data;
}