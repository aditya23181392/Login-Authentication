function register()
{
    let username =
    document.getElementById("username").value;

    let password =
    document.getElementById("password").value;

    localStorage.setItem("username", username);
    localStorage.setItem("password", password);

    alert("Registration Successful");

    window.location.href = "index.html";
}

function login()
{
    let user =
    document.getElementById("loginUser").value;

    let pass =
    document.getElementById("loginPass").value;

    let savedUser =
    localStorage.getItem("username");

    let savedPass =
    localStorage.getItem("password");

    if(user === savedUser && pass === savedPass)
    {
        localStorage.setItem("loggedIn","true");

        window.location.href = "dashboard.html";
    }
    else
    {
        alert("Invalid Username or Password");
    }
}

if(window.location.pathname.includes("dashboard.html"))
{
    if(localStorage.getItem("loggedIn") !== "true")
    {
        window.location.href = "index.html";
    }
}

function logout()
{
    localStorage.removeItem("loggedIn");

    window.location.href = "index.html";
}