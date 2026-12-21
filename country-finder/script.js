const countryForm = document.getElementById("countryForm");
const countryCodeInput = document.getElementById("countryCode");
const countryInfo = document.getElementById("countryInfo");
const message = document.getElementById("message");

countryForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const countryCode = countryCodeInput.value.trim().toUpperCase();

  countryInfo.innerHTML = "";
  message.textContent = "Loading country information...";

  try {
    const response = await fetch(`https://countries.dev/alpha/${countryCode}`);

    if (!response.ok) {
      throw new Error("Country not found. Try another code.");
    }

    const country = await response.json();

    message.textContent = "";

    countryInfo.innerHTML = `
            <div class="country-card">

                <h2>${country.flag} ${country.name}</h2>

                <img src="${country.flags.svg}"
                     alt="Flag of ${country.name}">

                <p><strong>Capital:</strong> ${country.capital}</p>

                <p><strong>Country Code:</strong> ${country.alpha2Code}</p>

                <p><strong>Region:</strong> ${country.region}</p>

                <p><strong>Population:</strong>
                    ${country.population.toLocaleString()}
                </p>

                <p><strong>Area:</strong>
                    ${country.area.toLocaleString()} km²
                </p>

            </div>
        `;
  } catch (error) {
    message.textContent = error.message;
  }
});
