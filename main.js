$(document).ready(function() {  // Waits until HTML is fully loaded before running code
  $.getJSON("data.json", function(data) {  // Fetches the json file and passes contents to data variable
    console.log(data); // Confirm data is loaded

    data.forEach(function(spot) {  // Loop through each item in the JSON array
      const mapsLink = `https://www.google.com/maps?q=${spot.location[0]},${spot.location[1]}`;  // Builds google maps link using long/lat from the spots location array
      // Creates a chunk of HTML, inserts spot name, description and maps link button then appends it to the spots-table tbody 
      const row = `
        <tr>
          <td>${spot.name}</td> 
          <td>${spot.description}</td>
          <td>
            <button class="map-btn" onclick="window.open('${mapsLink}', '_blank')">
              Open in Google Maps
            </button>
          </td>
        </tr>
      `;
      $("#spots-table tbody").append(row);
    });
  }).fail(function() {
    console.error("Could not load data.json");  // Lets us know if the json failed to load
  });
});

