import React from 'react'
import DataTable from 'datatables.net-react'
import DT from 'datatables.net-dt'
import 'datatables.net-dt/css/dataTables.dataTables.css';

import axios from 'axios'
import { useState, useEffect } from 'react'

export const Por_programa = () => {
  const url='http://api_ktx.redcusconorte.gob.pe/api/';

  const [programas, setProgramas]=useState([])
  const [cod_prg, setCod_prg]=useState([])
  const [kit, setKit]=useState([])

  const col=[
        {data:'codigo', title:'CODIGO'},
        {data:'nom_item', title:'NOMBRE', width:'25%'},
        {data:'nivel', title:'NIVEL'},
        {data:'tipo', title:'TIPO'},
        {data:'unidad', title:'UNIDAD'},
        {data:'clasificador', title:'CLASIFICADOR',width:'10%'},
        {data:'producto', title:'PRODUCTO',width:'25%'},
        {data:'sub_producto', title:'SUB PRODUCTO', width:'25%'}
    ];
  
  //obtener programas
  const get_programas=async()=>{
    try{
      const res = await axios.get(url+'programas');
      setProgramas(res.data);
    }catch(error){
      console.error(error);
    }
  }

  const get_cod_programa=(event)=>{
    setCod_prg(event.target.value)
    console.log('codigo prg:',cod_prg)
  }

  const get_kit_programa=async()=>{
    try{
      const res = await axios.get(url+'kit_programa'+'/'+cod_prg);
      setKit(res.data);
    }catch(error){
      console.error(error);
    }
  }

  useEffect(()=>{
    get_programas()
  },[])


  useEffect(()=>{
    get_kit_programa();
  }, [cod_prg])

  return (
    <>
    <div className='container-fluid p-1'>
      <div className='input-group shadow-lg'>
      <span className='input-group-text fs-4 fw-bold bg-secondary text-light'>Programas</span>
      <select name="cmb_prg" id="cmb_prg" className='form-select form-szelect-md' onChange={get_cod_programa}>
        <option value='-1'>Seleccione un programa</option>
        {
          programas.map(prg=>(
            <option key={prg.cod_prg} value={prg.cod_prg}>
              {prg.nom_prg}
            </option>
          ))
        }
      </select>
      </div>

      <div className='shadow-lg border rounded mt-3' >
      <DataTable data={kit}
        columns={col}
        className='display compact table-striped table-hover table-bordered border-light-subtle shadow-lg p-3' 
        options={{
          responsive: true,
          destroy:true,
          pageLength: 10,
          lengthMenu: [5,10, 15, 50, 75, 100],
          language: {
            search: "Buscar:",
            lengthMenu: "Mostrar _MENU_ registros por página",
            info: "Mostrando _START_ a _END_ de _TOTAL_ registros",
            paginate: {
              first: "<<",
              last: ">>",
              next: ">",
              previous: "<"
            }
          }
        }}
      />
      </div>


    </div>
    </>
  )
}
