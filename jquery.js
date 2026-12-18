class User {
    constructor(level, imageURL, points, name, description, color, linkedinURL) {
        this.level = level;
        this.imageURL = imageURL;
        this.points = points;
        this.name = name;
        this.description = description;
        this.color = color;
        this.linkedinURL = linkedinURL;
    }
}

const Eliza = new User(24, "https://cdn-icons-png.flaticon.com/512/6997/6997662.png", 1000, "Eliza", "I am a software engineer with a passion for creating innovative solutions. I enjoy working on challenging projects and collaborating with talented teams.", "#FF5733", "https://www.linkedin.com/in/eliza-profile");
const Shahnaz = new User(30, "https://cdn-icons-png.flaticon.com/512/6997/6997662.png", 1500, "Shahnaz", "I am a data scientist with expertise in machine learning and statistical analysis. I love exploring new datasets and uncovering insights that drive business decisions.", "#33FF57", "https://www.linkedin.com/in/shahnaz-profile");
const Anie = new User(25, "https://cdn-icons-png.flaticon.com/512/6997/6997668.png", 1200, "Anie", "I am a graphic designer with a keen eye for detail and a passion for creating visually stunning designs. I enjoy bringing creative ideas to life and delivering exceptional results.", "#5733FF", "https://www.linkedin.com/in/anie-profile");
const Zakia = new User(28, "https://cdn-icons-png.flaticon.com/512/6997/6997668.png", 1800, "Zakia", "I am a project manager with extensive experience in leading cross-functional teams and delivering successful projects. I thrive in fast-paced environments and excel at driving results.", "#FF33A1", "https://www.linkedin.com/in/zakia-profile");

const allUser = [Eliza, Shahnaz, Anie, Zakia];

function addUserCardtoDOM(user) {
    const cardHTML = `
        <div class="card">
            <div class="left-info" style="background-color: ${user.color};">
                <div class="level-badge">LEVEL ${user.level}</div>
                
                <img class="user-image" src="${user.imageURL}" alt="${user.name}">
                
                <div class="points">
                    ${user.points.toLocaleString()} POINTS
                    <div class="mini-buttons">
                        <button class="btn-minus" data-name="${user.name}">−</button>
                        <button class="btn-plus" data-name="${user.name}">+</button>
                    </div>
                </div>
            </div>
            <div class="right-info">
                <h2>${user.name}</h2>
                <p class="user-description">${user.description}</p>
                <div class="linkedin-link">
                    <a href="${user.linkedinURL}" target="_blank" rel="noopener">
                        <i class="fa-brands fa-linkedin"></i>
                    </a>
                </div>
            </div>
        </div>
    `;
    $('#card-container').append(cardHTML);
}

function renderUsersToDOM(userList) {
    $('#card-container').html(''); // kosongkan dulu
    userList.forEach(user => addUserCardtoDOM(user));
}

function changePoints(userName, amount) {
    const user = allUser.find(u => u.name === userName);
    if (!user) return;
    user.points = Math.max(0, user.points + amount);
    renderUsersToDOM(allUser);
}

function sortUsers() {
    const property = $('#sortBy').val();
    if (!property) return;

    allUser.sort((a, b) => {
        if (a[property] > b[property]) return 1;
        if (a[property] < b[property]) return -1;
        return 0;
    });

    renderUsersToDOM(allUser);
}

// ===== jQuery Events =====
$(document).ready(function() {
    // Sorting saat dropdown berubah
    $('#sortBy').on('change', sortUsers);

    // Event delegation untuk tombol + dan -
    $('#card-container').on('click', '.btn-minus', function() {
        const name = $(this).data('name');
        changePoints(name, -1);
    });

    $('#card-container').on('click', '.btn-plus', function() {
        const name = $(this).data('name');
        changePoints(name, 1);
    });

    // Render awal
    renderUsersToDOM(allUser);
});