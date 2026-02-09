let count = 0;
const click_button = document.getElementById("clicker")
const currnt_clicks = document.getElementById("clicks_lb")
const cps = document.getElementById("auto_clicks_lb")

function add_click_clicked() {
    count += 1;
    currnt_clicks.innerHTML = count;


}