const hours = document.getElementById("hour")
const minut = document.getElementById("min")
const secund = document.getElementById("sec")

setInterval(() => {
    const vaqt = new Date()
    const hour = vaqt.getHours()
    const min = vaqt.getMinutes()
    const sec = vaqt.getSeconds()

    hours.innerHTML = hour
    minut.innerHTML = min
    secund.innerHTML = sec

}, 1000);