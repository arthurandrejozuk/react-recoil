import { useSetRecoilState } from "recoil";
import { listaDeEventosState } from "../atom";
import { IEvento } from "../../interfaces/IEvento";
import { obterId } from "../../util";


// retorna uma função para adicionar um evento
const useAdicionarEvento = () => {
    // para poder modificar o estado do recoil é necessario fazer fora da função de retorno
    const setListaDeEvento = useSetRecoilState(listaDeEventosState);

    return (evento: IEvento) => {

        const hoje = new Date();
        // verifica se a data é anterior ao dia atual
        if(evento.inicio < hoje) {
            throw Error("Eventos não podem ser cadastrados com data menor do que a atual")
        }
        // cria o id de evento
        evento.id = obterId();
        // adiciona na lista de eventos
        return setListaDeEvento(listaAntiga => [...listaAntiga, evento])
    }
}

export default useAdicionarEvento;