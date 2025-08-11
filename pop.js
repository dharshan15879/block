const API_BASE = "http://localhost:5000/api"; // Change if backend runs elsewhere
let token = "";

// User Registration
async function registerUser() {
    const name = document.getElementById("regName")?.value;
    const email = document.getElementById("regEmail")?.value;
    const password = document.getElementById("regPassword")?.value;
    const gender = document.getElementById("regGender")?.value;
    const mobile = document.getElementById("regMobile")?.value;

    if (!name || !email || !password || !gender || !mobile) {
        alert("⚠️ Please fill all fields");
        return;
    }

    try {
        const res = await fetch(`${API_BASE}/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                full_name: name,
                email,
                password,
                gender,
                mobile_no: mobile
            })
        });

        const data = await res.json();
        if (res.ok) {
            alert("✅ Registration successful! Please login.");
            window.location.href = "login.html";
        } else {
            alert("❌ " + (data.message || "Registration failed"));
        }
    } catch (err) {
        console.error(err);
        alert("🚨 Error connecting to server");
    }
}

// User Login
async function loginUser() {
    const email = document.getElementById("loginEmail")?.value;
    const password = document.getElementById("loginPassword")?.value;

    if (!email || !password) {
        alert("⚠️ Please fill all fields");
        return;
    }

    try {
        const res = await fetch(`${API_BASE}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();
        if (data.token) {
            token = data.token;
            localStorage.setItem("authToken", token);
            alert("✅ Login successful!");
            window.location.href = "company.html"; // Redirect to company page
        } else {
            alert("❌ " + (data.message || "Login failed"));
        }
    } catch (err) {
        console.error(err);
        alert("🚨 Error connecting to server");
    }
}
