function showPage(page) {
    document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(page).classList.add('active');
  }
  
  function performSearch() {
    const rawInput = document.getElementById('searchInput').value.trim().toLowerCase();
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '';
  
    if (!rawInput) return;
  
    let category = null;
    if (rawInput.includes('beach')) category = 'beach';
    else if (rawInput.includes('temple')) category = 'temple';
    else if (rawInput.includes('countr')) category = 'country';
  
    if (!category) {
      resultsDiv.innerHTML = '<p>No matching category found. Try "beach", "temple", or "country".</p>';
      return;
    }
  
    fetch('travel_recommendation_api.json')
      .then(response => response.json())
      .then(data => {
        console.log(data);
        let items = [];
  
        if (category === 'beach') {
          items = data.beaches.map(b => ({
            name: b.name,
            imageUrl: b.imageUrl,
            description: b.description
          }));
        } else if (category === 'temple') {
          items = data.temples.map(t => ({
            name: t.name,
            imageUrl: t.imageUrl,
            description: t.description
          }));
        } else if (category === 'country') {
          data.countries.forEach(c => {
            c.cities.forEach(city => {
              items.push({
                name: city.name,
                imageUrl: city.imageUrl,
                description: city.description
              });
            });
          });
        }
  
        renderResults(items);
      })
      .catch(err => {
        console.error('Error fetching travel data:', err);
        resultsDiv.innerHTML = '<p>Error loading recommendations.</p>';
      });
  }
  
  function renderResults(items) {
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '';
  
    items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'result-card';
      card.innerHTML = `
        <img src="${item.imageUrl}" alt="${item.name}">
        <div class="info">
          <h3>${item.name}</h3>
          <p>${item.description}</p>
        </div>
      `;
      resultsDiv.appendChild(card);
    });
  }
  
  function clearResults() {
    document.getElementById('results').innerHTML = '';
    document.getElementById('searchInput').value = '';
  }