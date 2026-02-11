// Calculates precise age in years, months, and days from birthdate input
function age() { 
  // Parse input values from HTML elements, default to 0 if invalid/empty
  let y = parseInt(document.getElementById("year").value) || 0;
  let m = parseInt(document.getElementById("month").value) || 0;
  let d = parseInt(document.getElementById("day").value) || 0;

  // Exit if any date field is empty or invalid (0)
  if(!d || !m || !y) return;

  // Create birthdate object (subtract 1 from month since JS months are 0-indexed)
  let birthDate = new Date(y, m - 1, d);

  // Get current date for age comparison
  let today = new Date();

  // Calculate initial differences
  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  // Borrow from months if days went negative (e.g., 15th vs 20th)
  if (days < 0){ 
    months--;  // Subtract 1 month
    // Add days in previous month (last day of previous month)
    days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }

  // Borrow from years if months went negative (e.g., Dec vs Jan)
  if(months < 0) { 
    years--;  // Subtract 1 year
    months += 12;  // Add 12 months
  }

  // Update display elements with calculated age
  document.querySelector("#y").textContent = years + " years";
  document.querySelector("#m").textContent = months + " months";
  document.querySelector("#d").textContent = days + " days";
}

// Handles Enter key press to trigger age calculation
function handleEnter(event) {
  if (event.key === "Enter") {
    age();  // Calculate and display age when Enter is pressed
  }
}

// Resets form and display to initial empty state
function clearForm() {
  // Clear all input fields
  document.getElementById('day').value = '';
  document.getElementById('month').value = '';
  document.getElementById('year').value = '';
  
  // Reset display to placeholder dashes
  document.querySelector('#y').textContent = '--';
  document.querySelector('#m').textContent = '--';
  document.querySelector('#d').textContent = '--';
}
