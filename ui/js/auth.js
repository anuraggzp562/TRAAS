function registerUser() {


const fullName =
    document.getElementById(
        "fullName"
    ).value.trim();

const email =
    document.getElementById(
        "email"
    ).value.trim();

const password =
    document.getElementById(
        "password"
    ).value;

const role =
    document.getElementById(
        "role"
    ).value;

const designation =
    document.getElementById(
        "designation"
    ).value;

const department =
    document.getElementById(
        "department"
    ).value;

if(
    !fullName ||
    !email ||
    !password ||
    !designation
){

    document.getElementById(
        "message"
    ).textContent =
        "Please fill all fields";

    return;
}

if(
    role === "trainer" &&
    !department
){

    document.getElementById(
        "message"
    ).textContent =
        "Please select department";

    return;
}

const users =
    JSON.parse(
        localStorage.getItem(
            "users"
        )
    ) || [];

const existingUser =
    users.find(
        user =>
            user.email === email
    );

if(existingUser){

    document.getElementById(
        "message"
    ).textContent =
        "Email already registered";

    return;
}

const newUser = {

    id: Date.now(),

    fullName,

    email,

    password,

    role,

    designation,

    department:
        role === "trainer"
        ? department
        : "ALL",

    status: "Available",

    batchesAssigned: 0,

    batchesCompleted: 0,

    passRate: 0
};

users.push(
    newUser
);

localStorage.setItem(
    "users",
    JSON.stringify(users)
);

document.getElementById(
    "message"
).textContent =
    "Registration Successful";

setTimeout(() => {

    window.location.href =
        "login.html";

}, 1000);


}



function login() {

    const email =
        document.getElementById("email").value.trim();

    const password =
        document.getElementById("password").value;

    const users =
        JSON.parse(
            localStorage.getItem("users")
        ) || [];

    const user =
        users.find(
            u =>
                u.email === email &&
                u.password === password
        );

    if (!user) {

        document.getElementById("errorMsg").textContent =
            "Invalid Email or Password";

        return;
    }

    localStorage.setItem(
        "loggedInUser",
        JSON.stringify(user)
    );

    if (user.role === "admin") {

        window.location.href =
            "admin-dashboard.html";

    } else {

        window.location.href =
            "trainer-dashboard.html";
    }
}



function logout() {

    localStorage.removeItem(
        "loggedInUser"
    );

    window.location.href =
        "login.html";
}



function getLoggedInUser() {

    return JSON.parse(
        localStorage.getItem(
            "loggedInUser"
        )
    );
}