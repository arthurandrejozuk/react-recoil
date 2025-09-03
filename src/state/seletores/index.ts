import { selector } from "recoil";
import { filtroDeEventos, listaDeEventosState } from "../atom";
import { IEvento } from "../../interfaces/IEvento";

// Seletores criam um estado derivado

// Busca eventos filtrados ou retorna todos eventos 
export const eventosFiltradoState = selector({
    key:"eventosFiltradoState",
    get: ({ get }) => {
        const filtro = get(filtroDeEventos);
        const todosOsEventos = get(listaDeEventosState);
        const eventos = todosOsEventos.filter(evt => {
            if(!filtro.data){
                return true;
            }
            const ehOMesmoDia = filtro.data.toISOString().slice(0,10) === evt.inicio.toISOString().slice(0,10);
            return ehOMesmoDia;
        })
        return eventos;
    }
})

// Busca os eventos pela API(JSON-SERVER)
export const eventosAsync = selector({
    key:"eventosAsync",
    get: async ({get}) => {
        const res = await fetch("http://localhost:8000/eventos")
        const eventosJson: IEvento[] = await res.json();
        return eventosJson.map(evento => ({
            ...evento,
            inicio: new Date(evento.inicio),
            fim: new Date(evento.fim)
        }));
    }
})
