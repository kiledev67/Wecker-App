let alarmTime = null
let countdownInterval = null
const clock = document.getElementById("clock")
const alarmSound = document.getElementById("alarmSound")
const timerDisplay = document.getElementById("timerDisplay")

function updateClock() {
    const now = new Date()
    const hours = String(now.getHours()).padStart(2,'0')
    const minutes = String(now.getMinutes()).padStart(2,'0')
    clock.textContent = hours + ":" + minutes
    if(alarmTime === hours + ":" + minutes){
        alarmSound.play()
        setTimeout(()=>{
            alarmSound.pause()
            alarmSound.currentTime = 0
        }, 10000)
        clearInterval(countdownInterval)
        timerDisplay.textContent = "Wecker klingelt!"
        alarmTime = null
    }
}
setInterval(updateClock, 1000)

function startCountdown(targetTime) {
    clearInterval(countdownInterval)
    function updateCountdown() {
        const now = new Date()
        const diff = targetTime - now
        if(diff <= 0){
            timerDisplay.textContent = "Wecker klingelt!"
            clearInterval(countdownInterval)
            return
        }
        const hours = Math.floor(diff/1000/60/60)
        const minutes = Math.floor((diff/1000/60)%60)
        const seconds = Math.floor((diff/1000)%60)
        timerDisplay.textContent = `Noch ${hours.toString().padStart(2,'0')}:${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`
    }
    updateCountdown()
    countdownInterval = setInterval(updateCountdown, 1000)
}

const menuModal = document.getElementById("menuModal")
document.querySelector(".menu-image").addEventListener("click", ()=> menuModal.style.display="flex")
document.getElementById("closeMenu").addEventListener("click", ()=> menuModal.style.display="none")
document.getElementById("menuAlarm").addEventListener("click", ()=>{
    menuModal.style.display="none"
    document.getElementById("alarmModal").style.display="flex"
})
document.getElementById("menuPrivacy").addEventListener("click", ()=>{
    menuModal.style.display="none"
    document.getElementById("privacyModal").style.display="flex"
})
document.getElementById("closeAlarmModal").addEventListener("click", ()=> document.getElementById("alarmModal").style.display="none")

document.getElementById("confirmAlarm").addEventListener("click", ()=>{
    const timeInput = document.getElementById("alarmTime").value
    if(timeInput){
        const now = new Date()
        const [hours, minutes] = timeInput.split(":")
        const target = new Date()
        target.setHours(hours, minutes, 0, 0)
        if(target < now) target.setDate(target.getDate()+1)
        alarmTime = timeInput
        startCountdown(target)
        document.getElementById("alarmModal").style.display="none"
    }
})

document.getElementById("setAlarm").addEventListener("click", ()=> document.getElementById("alarmModal").style.display="flex")

document.getElementById("stopAlarm").addEventListener("click", ()=>{
    alarmTime = null
    clearInterval(countdownInterval)
    timerDisplay.textContent = ""
    alarmSound.pause()
    alarmSound.currentTime = 0
    alert("Wecker gelöscht")
})

const privacyModal = document.getElementById("privacyModal")
if(!localStorage.getItem("privacyAccepted")) privacyModal.style.display="flex"
document.getElementById("acceptPrivacy").addEventListener("click", ()=>{
    localStorage.setItem("privacyAccepted","true")
    privacyModal.style.display="none"
})
document.getElementById("declinePrivacy").addEventListener("click", ()=>{
    alert("Du musst akzeptieren, damit die App funktioniert")
})

