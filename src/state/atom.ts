import { atom } from "recoil";
import { IEvento } from "../interfaces/IEvento";
import { IFiltroDeEventos } from "../interfaces/IFiltroDeEventos";
import { eventosAsync } from "./seletores";

// Iniciamos um atom de eventos, e utilizaremos está lista com outras funções do recoil para modifica-la

export const listaDeEventosState = atom<IEvento[]>({
  key: "listaDeEventosState",
  // busca os eventos pelo seletor eventosAsync
  default: eventosAsync
});

export const filtroDeEventos = atom<IFiltroDeEventos>({
  key: "filtroDeEventos",
  default: {}
})