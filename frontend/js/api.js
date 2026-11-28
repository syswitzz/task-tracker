const API_URL = "http://127.0.0.1:8000";


async function getToken(){
    const formData = new URLSearchParams();

    formData.append("username", "user@example.com");
    formData.append("password", "stringst");

    const response = await fetch(`${API_URL}/users/token`, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData
    })

    if(!response.ok){
        throw new Error("Login failed: " + response.status);
    }

    return response.json();
}
