function updateClock() {
    const now = new Date();
  
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
  
    // Add leading zeros
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;
  
    // Time format
    const timeString = `${hours}:${minutes}:${seconds}`;
  
    // Date format
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString(undefined, options);
  
    document.getElementById("time").textContent = timeString;
    document.getElementById("date").textContent = dateString;
  }
  
  // Update every second
  setInterval(updateClock, 1000);
  updateClock(); // Call immediately
  