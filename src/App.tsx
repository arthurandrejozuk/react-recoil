import React, { Suspense, useState } from "react";
import style from "./App.module.scss";
import Card from "./components/Card";
import Formulario from "./components/Formulario";
import { IEvento } from "./interfaces/IEvento";
import Calendario from "./components/Calendario";
import ListaDeEventos from "./components/ListaDeEventos";
import { RecoilRoot } from "recoil";
import DebugObserver from "./components/DebugObserver";

function App() {
  
  // Para que seja possível utilizar o estados do recoil em todos componentes, é preciso colocar seu provider, igual o contextAPI, em uma camada superior

  return (
    <RecoilRoot>
      <DebugObserver/>
      <Suspense fallback="Está carregando">
        <div className={style.App}>
          <div className={style.Coluna}>
            <Card>
              <Formulario />
            </Card>
            <hr />
            <Card>
              <ListaDeEventos />
            </Card>
          </div>
          <div className={style.Coluna}>
            <Calendario />
          </div>
        </div>
      </Suspense>
    </RecoilRoot>
  );
}
//   const [eventos, setEventos] = useState<IEvento[]>([

// ])

// const filtrados = !filtro
//   // ? eventos
//   // : eventos.filter((evento) =>
//   //   filtro!.toISOString().slice(0, 10) === evento.inicio.toISOString().slice(0, 10)
//   );

export default App;
