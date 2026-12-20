const fetchBtn = document.getElementById("fetchBtn");
const userInfo = document.getElementById("userInfo");

fetchBtn.addEventListener("click", async function () {
  const response = await fetch("https://jsonplaceholder.typicode.com/users/1");

  const data = await response.json();

  userInfo.innerHTML = `
        <h2>${data.name}</h2>
        <p>Email: ${data.email}</p>
        <p>City: ${data.address.city}</p>
    `;
});
