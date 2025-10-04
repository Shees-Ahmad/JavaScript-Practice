const clock = document.getElementById('clock');




setInterval(function() {
    let date = new Date();
    const newDate = date.toLocaleTimeString()
    clock.innerHTML = newDate
}, 1000)