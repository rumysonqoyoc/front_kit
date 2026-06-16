import React from 'react'
//import { Button, Alert } from 'react-bootstrap';
import { useEffect, useState } from 'react'
import DataTable from 'datatables.net-react'
//import DataTable from 'datatables.net-dt'
//import DT from 'datatables.net-bs5'
import DT from 'datatables.net-dt'
import axios from 'axios'
import './Paginas.css'

DataTable.use(DT)

const url='http://api_ktx.redcusconorte.gob.pe/api/'

export const Inicio = () => {
    const [kit, setKit]=useState([])
    const [cadena, setCadena]=useState('')

    const cambio=(e)=>{
        setCadena(e.target.value)
    }

    const manejar_enter=(e)=>{
        if(e.key==='Enter'){
            buscar()
        }

    }

    const editarFila = (id) => { alert(`Editar registro: ${id}`); };
    const eliminarFila = (id) => { alert(`Eliminar registro: ${id}`); };


    const col=[
        {data:'codigo', title:'CODIGO', width:'2%'},
        {data:'nom_item', title:'NOMBRE', width:'25%'},
        {data:'nivel', title:'NIVEL', width:'3%'},
        {data:'tipo', title:'TIPO', width:'2%'},
        {data:'unidad', title:'UNIDAD', width:'3%'},
        {data:'clasificador', title:'CLASIFICADOR',width:'5%'},
        {data:'producto', title:'PRODUCTO',width:'30%'},
        {data:'sub_producto', title:'SUB PRODUCTO', width:'30%'}
    ];
    
    const get_ini=async()=>{
        try{
            const res=await axios.get(url+'inicio')
            setKit(res.data)
            console.log('kits inicio:',kit)
        }catch(error){
            console.error(error)
        }
    }

    const buscar=async()=>{
        try{
            const res=await axios.get(url+'buscar'+'/'+cadena)
            setKit(res.data)
        }catch(error){
            console.error(error)
        }
    }

    const manejar=(fila)=>{
        console.log('fila seleccionada:',fila);        
    }

    useEffect(()=>{
        get_ini();
    },[])



  return (
    <div className=' container-fluid p-3 shadow-lg'>
    <div className='input-group shadow-lg'>
        <span className='input-group-text' id='lbl_bus'>cadena de busqueda</span>
        <input id='txt_bus' name='txt_bus' value={cadena} onChange={cambio} onKeyDown={manejar_enter} className='form-control'/>
    </div>
    <button className='btn btn-primary btn-lg' onClick={buscar}>Buscar</button>
    <div className='shadow-lg' p-3>
    <DataTable data={kit}
     columns={col}
     className='display table-striped table-hover compact p-3'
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
  )
}
