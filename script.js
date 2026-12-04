
let student = "";

let groups = [
    {
        id: 1,
        name: "Python Beginners",
        subject: "Python",
        description: "Learn Python programming together.",
        members: 5
    },
    {
        id: 2,
        name: "Java Learners",
        subject: "Java",
        description: "Practice Java programming.",
        members: 8
    },
    {
        id: 3,
        name: "AI Study Team",
        subject: "Artificial Intelligence",
        description: "Explore AI and machine learning.",
        members: 6
    },
    {
        id: 4,
        name: "Web Developers",
        subject: "Web Development",
        description: "Learn HTML, CSS and JavaScript.",
        members: 4
    }
];

let joined = [];

function registerStudent() {
    const name = document.getElementById("studentName").value.trim();

    if (name === "") {
        alert("Please enter your name!");
        return;
    }

    student = name;

    document.getElementById("welcome").innerText =
        "Welcome, " + student + "!";

    alert("Registration successful!");
}

function displayGroups() {
    const list = document.getElementById("groupList");
    const search = document.getElementById("search")
        .value.toLowerCase();

    const subject = document.getElementById("subjectFilter").value;

    list.innerHTML = "";

    const filtered = groups.filter(group =>
        group.name.toLowerCase().includes(search) ||
        group.subject.toLowerCase().includes(search)
    ).filter(group =>
        subject === "" || group.subject === subject
    );

    if (filtered.length === 0) {
        list.innerHTML = "<p>No study groups found.</p>";
        return;
    }

    filtered.forEach(group => {
        const card = document.createElement("div");
        card.className = "group-card";

        const title = document.createElement("h3");
        title.textContent = group.name;

        const subjectText = document.createElement("p");
        subjectText.textContent = "Subject: " + group.subject;

        const description = document.createElement("p");
        description.textContent = group.description;

        const members = document.createElement("p");
        members.textContent = "Members: " + group.members;

        const button = document.createElement("button");

        const isJoined = joined.some(g => g.id === group.id);

        button.textContent = isJoined ? "Joined" : "Join Group";
        button.disabled = isJoined;

        button.onclick = () => joinGroup(group.id);

        card.append(title, subjectText, description, members, button);
        list.appendChild(card);
    });
}

function joinGroup(id) {
    if (!student) {
        alert("Please register before joining a group.");
        return;
    }

    const group = groups.find(g => g.id === id);

    if (!group || joined.some(g => g.id === id)) {
        return;
    }

    group.members++;
    joined.push(group);

    displayGroups();
    displayJoinedGroups();

    alert("You joined " + group.name + " successfully!");
}

document.getElementById("groupForm").addEventListener(
    "submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("groupName").value.trim();
        const subject = document.getElementById("groupSubject").value.trim();
        const description = document.getElementById("description").value.trim();

        if (!name || !subject || !description) {
            alert("Please fill all fields.");
            return;
        }

        const newGroup = {
            id: Date.now(),
            name: name,
            subject: subject,
            description: description,
            members: 1
        };

        groups.push(newGroup);

        this.reset();

        displayGroups();

        alert("Study group created successfully!");
    }
);

function displayJoinedGroups() {
    const container = document.getElementById("joinedGroups");
    container.innerHTML = "";

    if (joined.length === 0) {
        container.textContent = "You have not joined any groups yet.";
        return;
    }

    joined.forEach(group => {
        const card = document.createElement("div");
        card.className = "joined-card";

        const title = document.createElement("h3");
        title.textContent = group.name;

        const subject = document.createElement("p");
        subject.textContent = "Subject: " + group.subject;

        card.append(title, subject);
        container.appendChild(card);
    });
}

displayGroups();
displayJoinedGroups();
