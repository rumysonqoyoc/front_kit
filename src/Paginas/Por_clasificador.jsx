import React from 'react'
import DataTable from 'datatables.net-react'
import DT from 'datatables.net-dt'
import 'datatables.net-dt/css/dataTables.dataTables.css';

import axios from 'axios'
import { useState, useEffect } from 'react'

export const Por_clasificador = () => {
  const url='http://api_ktx.redcusconorte.gob.pe/api/';

  const [clasif, setClasif]=useState([])
  const [cod_clf, setCod_clf]=useState([])
  const [kit, setKit]=useState([])

  const col=[
        {data:'codigo', title:'CODIGO', width:'5%'},
        {data:'nom_item', title:'NOMBRE', width:'25%'},
        {data:'nivel', title:'NIVEL', width:'5%'},
        {data:'tipo', title:'TIPO',width:'5%'},
        {data:'unidad', title:'UNIDAD', width:'5%'},
        {data:'cod_prg', title:'PROGRAMA',width:'5%'},
        {data:'producto', title:'PRODUCTO',width:'25%'},
        {data:'sub_producto', title:'SUB PRODUCTO', width:'25%'}
    ];
  
  //obtener programas
  const get_clasif=async()=>{
    try{
      const res = await axios.get(url+'clasificadores');
      setClasif(res.data);
    }catch(error){
      console.error(error);
    }
  }

  const get_cod_clasif=(event)=>{
    setCod_clf(event.target.value)
  }

  const get_kit_clasificador=async()=>{
    try{
      const res = await axios.get(url+'kit_clasificador'+'/'+cod_clf);
      setKit(res.data);
    }catch(error){
      console.error(error);
    }
  }

  useEffect(()=>{
    get_clasif()
  },[])


  useEffect(()=>{
    get_kit_clasificador();
  }, [cod_clf])

  return (
    <>
    <div className='container-fluid p-1'>
      <div className='input-group shadow-lg'>
      <span className='input-group-text fs-4 fw-bold bg-secondary text-light'>Clasificador</span>
      <select name="cmb_prg" id="cmb_prg" className='form-select form-szelect-md' onChange={get_cod_clasif}>
        <option value='-1'>Seleccione un clasificador</option>
        {
          clasif.map(clf=>(
            <option key={clf.cod_clf} value={clf.cod_clf}>
              {clf.cod_clf}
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
