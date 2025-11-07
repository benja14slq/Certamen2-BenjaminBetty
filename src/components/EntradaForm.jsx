import React, { useState } from 'react'
import { Panel } from 'primereact/panel';
import { InputText } from 'primereact/inputtext';
import { SelectButton } from 'primereact/selectbutton';
import { Dropdown } from 'primereact/dropdown';
import { InputNumber } from 'primereact/inputnumber';
import { ListBox } from 'primereact/listbox';
import { Button } from 'primereact/button';
        

function EntradaForm({ onGuardarEntrada = (entrada) => {} }) {

    const dias = ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes"];
    const [dia, setDia] = useState(dias[0]);
    const tiposPago = ["Efectivo", "Tarjeta"];
    const [pago, setPago] = useState(tiposPago[0]);
    const [cantidad, setCantidad] = useState(1);
    const [ciudad, setCiudad] = useState("");
    const peliculas = ["Wifi Ralph", "Dragon Ball Super Broly", "Cascanueces", "El Grinch"];
    const [pelicula, setPelicula] = useState(peliculas[0]);

    const handleClick = () => {
        const entrada = { dia, pago, cantidad, ciudad, pelicula, fecha: new Date().toISOString() };
        onGuardarEntrada(entrada);
        setCantidad(1);
        setCiudad("");
        setPelicula(peliculas[0]);
    }
    
    return (
        <Panel header="Comprar entradas">
            <div className="mb-3 d-flex flex-column">
                <label htmlFor="dia-select">Rango</label>
                <Dropdown id="dia-select" value={dia} onChange={e=>{setDia(e.value)}} options={dias}
                    placeholder='Seleccione un día' checkmark={true} highlightOnSelect={false} />
            </div>
            <div className='mb-3 d-flex flex-column'>
                <label htmlFor="tipo-pago-select">Tipo de Pago</label>
                <SelectButton id='tipo-pago-select' value={pago} onChange={(e) => setPago(e.value)} options={tiposPago} />
            </div>
            <div className="mb-3">
                <label htmlFor="cantidad-entrada">Cantidad de Entradas</label>
                <InputNumber id="cantidad-entrada" value={cantidad} onValueChange={e=>setCantidad(e.value)} mode="decimal" showButtons min={1} />
            </div>
            <div className='mb-3 d-flex flex-column'>
                <label htmlFor="ciudad-txt">Ciudad</label>
                <InputText id="ciudad-txt" 
                value={ciudad}
                onChange={(e) => setCiudad(e.target.value)}
                aria-describedby="ciudad-help" />
            </div>
            <div className="mb-3 d-flex flex-column">
                <label htmlFor="pelicula-select">Pelicula</label>
                <ListBox id='pelicula-select' value={pelicula} onChange={(e) => setPelicula(e.value)} options={peliculas} className="w-full md:w-14rem" />
            </div>
            <div className="mb-3 d-flex flex-column">
                <Button label='Comprar' severity='info' onClick={handleClick} rounded />
            </div>
        </Panel>
    )
}

export default EntradaForm
