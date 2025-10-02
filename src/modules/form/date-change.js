import { schedulesDay, schedulesDays } from "../schedules/load.js"

// selecionar o input de data
const selectedDate = document.getElementById("date")

// recarregar a lista de horarios quando o input mudar
selectedDate.onchange = () => schedulesDay()