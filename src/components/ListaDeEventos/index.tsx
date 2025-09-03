import React from 'react';
import Evento from '../Evento';
import Filtro from '../Filtro';
import style from './ListaDeEventos.module.scss';
import { useRecoilValue } from 'recoil';
import { listaDeEventosState } from '../../state/atom';
import { IEvento } from '../../interfaces/IEvento';
import useListaDeEventos from '../../state/hooks/useListaDeEventos';
const ListaDeEventos: React.FC = () => {

    // Apenas buscamos o lista de eventos com useRecoilValue;
    const eventosFiltrado = useListaDeEventos()
   

  return (<section>
    <Filtro  />
    <div className={style.Scroll}>
      {eventosFiltrado.map((evento: IEvento) => (
        <Evento evento={evento} key={evento.id} />
      ))}
    </div>
  </section>)
}

export default ListaDeEventos;