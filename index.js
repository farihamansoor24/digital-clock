    
    setInterval(() => {
        let date = new Date();
        let hours = date.getHours();
        let minutes = date.getMinutes();
        let seconds = date.getSeconds();
         hours = hours % 12 || 12;
        if(hours<10){
            hours = "0" + hours;
        }
        if(minutes<10){
            minutes = "0" + minutes;
        }
        if(seconds<10){
            seconds = "0" + seconds;
        }
        let time = `${hours}:${minutes}:${seconds}`;
        (hours<12) ? time += " AM" : time += " PM";
       
document.getElementById("time").innerText = 
time;
        // console.log(`${hours}:${minutes}:${seconds}`);

    }, 1000);


document.getElementById("date").innerText = new Date().toDateString();