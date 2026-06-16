import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import { Inicio } from './Paginas/Inicio'
import { Por_programa } from './Paginas/Por_programa'
import { Por_producto } from './Paginas/Por_producto'
import { Por_sub_producto } from './Paginas/Por_sub_producto'
import { Por_item } from './Paginas/Por_item'
import { Por_clasificador } from './Paginas/Por_clasificador'
import { Por_grupo_clase_familia } from './Paginas/Por_grupo_clase_familia'
import { Layout } from './componentes/Layout';

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route index element={ <Inicio/> } />
          <Route path='/programa' element={ <Por_programa/> } />
          <Route path='/producto' element={ <Por_producto/> } />
          <Route path='/sub_producto' element={ <Por_sub_producto/> } />
          <Route path='/clasificador' element={ <Por_clasificador/> } />
        </Route>
      </Routes>
    </BrowserRouter>
    
  )
}
