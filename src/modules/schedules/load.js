import { scheduleFetchByDay  } from "../../services/schedule-fetch-by-day.js"
import { schedulesShow } from "../schedules/show.js"
import { hoursLoad } from "../form/hours-load.js"

// seleciona o input da data
const selectedDate = document.getElementById("date")

export async function schedulesDay(){
    // obtém a data do input 
    const date = selectedDate.value

    // buscar na api os agendamentos
    const dailySchedules = await scheduleFetchByDay({ date })
    
    // exibe os agendamentos
    schedulesShow ({ dailySchedules })

    // renderiza as horas disponiveis
    hoursLoad({ date, dailySchedules })
}