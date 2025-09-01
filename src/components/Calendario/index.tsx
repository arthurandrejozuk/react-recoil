
import style from './Calendario.module.scss';
import ptBR from './localizacao/ptBR.json'
import Kalend, { CalendarEvent, CalendarView, OnEventDragFinish } from 'kalend'
import 'kalend/dist/styles/index.css';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import { listaDeEventosState } from '../../state/atom';

interface IKalendEvento {
  id?: number
  startAt: string
  endAt: string
  summary: string
  color: string
}


const Calendario = () => {
  
  const eventos = useRecoilValue(listaDeEventosState);
  const eventosKalend = new Map<string, IKalendEvento[]>();
  const setListaDeEventos = useSetRecoilState(listaDeEventosState);

  eventos.forEach(evento => {
    const chave = evento.inicio.toISOString().slice(0, 10) 
    if (!eventosKalend.has(chave)) {
      eventosKalend.set(chave, [])
    }
    eventosKalend.get(chave)?.push({
      id: evento.id,
      startAt: evento.inicio.toISOString(),
      endAt: evento.fim.toISOString(),
      summary: evento.descricao,
      color: 'blue'
    })
  })

  // Configurando o dragEvent de kalend

  const onEventDragFinish: OnEventDragFinish = (
    kalendEventoInalterado: CalendarEvent,
    kalendEventoAlterado: CalendarEvent,
    
    ) => {
      // Pega o evento com mesma descrição 
      const evento = eventos.find(evento => evento.descricao === kalendEventoAlterado.summary)
      // caso exista insere no evento atualizado todos as informações
      if(evento) {
        // precisamos inserir as informações em uma variavel, pois não podemos mudar a data diretamento da const evento, por ser um estado do recoil
        const eventoAtualizado = {
          ...evento
        }

        // Atualizamos as datas de começo e fim
        eventoAtualizado.inicio = new Date(kalendEventoAlterado.startAt);
        eventoAtualizado.fim = new Date(kalendEventoAlterado.endAt);
        // e mudamos o estado de evento no recoil
        setListaDeEventos(listaAntiga => {
          const indice = listaAntiga.findIndex(evt => evt.id === eventoAtualizado.id)
          return [...listaAntiga.slice(0, indice), eventoAtualizado, ...listaAntiga.slice(indice + 1)]
        })
      }
    };

  return (
    <div className={style.Container}>
      <Kalend
        events={Object.fromEntries(eventosKalend)}
        initialDate={new Date().toISOString()}
        hourHeight={60}
        initialView={CalendarView.WEEK}
        timeFormat={'24'}
        weekDayStart={'Monday'}
        calendarIDsHidden={['work']}
        language={'customLanguage'}
        customLanguage={ptBR}
        onEventDragFinish={onEventDragFinish}
      />
    </div>
  );
}

export default Calendario