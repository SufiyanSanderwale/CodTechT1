function getUser() {
    fetch("https://randomuser.me/api/")
        .then(response => response.json())
        .then(data => {
            let user = data.results[0];

            document.getElementById("userCard").innerHTML = `
                <img src="${user.picture.large}" alt="User Image">
                <h3>${user.name.first} ${user.name.last}</h3>
                <p>Email: ${user.email}</p>
                <p>Country: ${user.location.country}</p>
            `;
        })
        .catch(error => {
            document.getElementById("userCard").innerHTML = "Error loading data";
        });
}

getUser(); // page load pe data aaye