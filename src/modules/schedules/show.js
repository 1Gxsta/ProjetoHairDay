import dayjs from "dayjs";

// selecionar as sessões manhã tarde e noite
const periodMorning = document.getElementById("period-morning")
const periodAfternoon = document.getElementById("period-afternoon")
const periodNight = document.getElementById("period-night")

export function schedulesShow ({ dailySchedules }){
    try {
        // limpa a lista
        periodMorning.innerHTML = ""
        periodAfternoon.innerHTML = ""
        periodNight.innerHTML = ""

        // renderizar os agendamentos por periodo.
        dailySchedules.forEach((schedule) => {
         const item = document.createElement("li")
         const time = document.createElement("strong")
         const name = document.createElement("span")
         
         // adicionar o id do agendamento
         item.setAttribute("data-id", schedule.id)

         time.textContent = dayjs(schedule.when).format("HH:mm")
         name.textContent = schedule.name

         // criar o icone de cancelar o agendamento
         const cancelIcon = document.createElement("img")
         cancelIcon.classList.add("cancel-icon")
         cancelIcon.setAttribute("src", "./src/assets/cancel.svg")
         cancelIcon.setAttribute("alt", "Cancelar")

         // adicionar o tempo, nome e ícone no item
         item.append(time, name, cancelIcon)

         //obtem somente a hora
         const hour =dayjs(schedule.when).hour()

         //renderizar o agendamento na sessão (manhão tarde ou noite)
         if (hour <= 13) {
            periodMorning.appendChild(item)
         } else if (hour > 12 && hour <= 18) {
            periodAfternoon.appendChild(item)
         } else {
            periodNight.appendChild(item)
         }
        })
    } catch (error) {
        alaert ("Não foi possivel exibir os agendamentos")
        console.log("error")
    }
}