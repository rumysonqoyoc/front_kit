import React from 'react'
import DataTable from 'datatables.net-react'
import DT from 'datatables.net-dt'
import 'datatables.net-dt/css/dataTables.dataTables.css';

import axios from 'axios'
import { useState, useEffect } from 'react'
import { width } from '@fortawesome/free-brands-svg-icons/fa11ty';

export const Por_sub_producto = () => {
  const url='http://api_ktx.redcusconorte.gob.pe/api/';

  const [programas, setProgramas]=useState([])
  const [productos, setProductos]=useState([])
  const [sub_productos, setSub_productos]=useState([])
  const [cod_prg, setCod_prg]=useState([])
  const [cod_prd, setCod_prd]=useState([])
  const [cod_sub, setCod_sub]=useState([])
  const [kit, setKit]=useState([])

  const col=[
        {data:'codigo', title:'CODIGO', width:'10%'},
        {data:'nom_item', title:'NOMBRE', width:'60%'},
        {data:'nivel', title:'NIVEL', width:'5%'},
        {data:'tipo', title:'TIPO', width:'5%'},
        {data:'unidad', title:'UNIDAD', width:'10%'},
        {data:'clasificador', title:'CLASIFICADOR',width:'10%'},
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

  const get_productos=async()=>{
    try{
      const res = await axios.get(url+'productos'+'/'+cod_prg);
      setProductos(res.data);
    }catch(error){
      console.error(error);
    }
  }

  const get_sub_productos=async()=>{
    try{
      const res = await axios.get(url+'sub_productos'+'/'+cod_prg+'/'+cod_prd);
      setSub_productos(res.data);
      console.log('sub prod:',res.data)
    }catch(error){
      console.error(error);
    }
  }

  const get_cod_programa=(event)=>{
    setCod_prg(event.target.value)
    console.log('codigo prg:',cod_prg)
  }

  const get_cod_producto=(event)=>{
    setCod_prd(event.target.value)
  }

  const get_cod_sub_producto=(event)=>{
    setCod_sub(event.target.value)
  }

  const get_kit_sub_producto=async()=>{
    try{
      const res = await axios.get(url+'kit_sub_producto'+'/'+cod_prg+'/'+cod_prd+'/'+cod_sub);
      setKit(res.data);
    }catch(error){
      console.error(error);
    }
  }

  useEffect(()=>{
    get_programas()
  }, [])

  useEffect(()=>{
    get_productos()
  }, [cod_prg])

  useEffect(()=>{
    get_sub_productos()
  }, [cod_prg, cod_prd])

  useEffect(()=>{
    get_kit_sub_producto()
  }, [cod_prg, cod_prd, cod_sub])

  return (
    <>
    <div className='container-fluid p-1'>
      <div className='row shadow-lg border border-secondary rounded p-2'>
        <div className='col-4'>
      <div className='input-group shadow-md'>
      <span className='input-group-text fw-bold bg-secondary text-light'>Programas</span>
      <select name="cmb_prg" id="cmb_prg" className='form-select form-select-md' onChange={get_cod_programa}>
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
      </div>
      
      <div className='col-4'>
      <div className='input-group shadow-md'>
      <span className='input-group-text fw-bold bg-secondary text-light'>Productos</span>
      <select name="cmb_prd" id="cmb_prd" className='form-select form-select-md' onChange={get_cod_producto}>
        <option value='-1'>Seleccione un producto</option>
        {
          productos.map(prg=>(
            <option key={prg.cod_prd} value={prg.cod_prd}>
              {prg.nom_prd}
            </option>
          ))
        }
      </select>
      </div>
      </div>

      <div className='col-4'>
      <div className='input-group shadow-md'>
      <span className='input-group-text fw-bold bg-secondary text-light'>Sub Productos</span>
      <select name="cmb_prd" id="cmb_prd" className='form-select form-select-md' onChange={get_cod_sub_producto}>
        <option value='-1'>Seleccione un sub producto</option>
        {
          sub_productos.map(sub=>(
            <option key={sub.cod_sub} value={sub.cod_sub}>
              {sub.nom_sub}
            </option>
          ))
        }
      </select>
      </div>
      </div>

      </div>

      <div className='border-ligt shadow-lg rounded border border-secondary mt-3'>
      <DataTable data={kit}
        columns={col}
        className='display compact table-striped table-hover shadow-lg' 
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
