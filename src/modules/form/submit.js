import dayjs from "dayjs"

import {scheduleNew} from "../../services/schedule-new.js"
import { schedulesDay} from "../schedules/load.js"

const form = document.querySelector("form")
const clientName = document.getElementById("client")
const selectedDate = document.getElementById("date")

//data atual para formatar o input
const inputToday = dayjs(new Date()).format("YYYY-MM-DD")

// carrega a data atual
selectedDate.value = inputToday

//definir a data minima como a data atual
selectedDate.min = inputToday

form.onsubmit = async (event) => {
    //previne o comportamento padrão de carregar a página
    event.preventDefault()


    try {
        // recuperando o nome do cliente.
        const name = clientName.value.trim()

        if(!name) {
            return alert ("informe o nome do cliente!")
        }

        //recuperar o horario selecionado
        const hourSelected = document.querySelector(".hour-selected")

        if(!hourSelected) {
            return alert("Selecione a hora")
        }
        const [hour] = hourSelected.innerText.split(":")

        const when = dayjs(selectedDate.value).add(hour, "hour")

        // gerar um id
        const id = new Date().getTime()

        // faz o agendamento
        await scheduleNew({
            id,
            name,
            when,
        })

        //recarregar os agendamentos.
        await schedulesDay ()

        //limpa o input de nome do client
        clientName.value = ""
    } catch (error) {
        alert ("Não foi possivel realizar o agendamento")
        console.log(error)
    }
}