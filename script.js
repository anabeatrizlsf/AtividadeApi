document.getElementById("searchBtn").addEventListener("click", () => {
  const countryName = document.getElementById("countryInput").value.trim();
  if (countryName === "") {
    alert("Digite o nome de um país!");
    return;
  }

  fetch(`https://restcountries.com/v3.1/translation/${countryName}`)
    .then(response => {
      if (!response.ok) throw new Error("País não encontrado");
      return response.json();
    })
    .then(data => {
      const country = data[0];
      const resultDiv = document.getElementById("result");

      resultDiv.innerHTML = `
        <img src="${country.flags.svg}" alt="Bandeira de ${country.translations.por.common}">
        <h2>${country.translations.por.common}</h2>
        <p><strong>Capital:</strong> ${country.capital ? country.capital[0] : "Não disponível"}</p>
        <p><strong>População:</strong> ${country.population.toLocaleString("pt-BR")}</p>
        <p><strong>Idioma(s):</strong> ${Object.values(country.languages).join(", ")}</p>
        <p><strong>Moeda(s):</strong> ${Object.values(country.currencies)
            .map(c => c.name + " (" + c.symbol + ")")
            .join(", ")}</p>
      `;

      resultDiv.classList.remove("hidden");
    })
    .catch(error => {
      alert(error.message);
    });
});
