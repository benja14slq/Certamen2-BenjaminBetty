import React from 'react'
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';

function EntradasTable({entradas}) {

    const valorPagar = (entradas) => {
        return entradas.cantidad * 5000;
    }

    return(
        <div>
            <DataTable value={entradas} tableStyle={{ minWidth: '50rem' }}>
                <Column field="dia" header="Día"></Column>
                <Column field="pelicula" header="Pelicula"></Column>
                <Column field="cantidad" header="Cantidad Entradas"></Column>
                <Column body={valorPagar} header="Valor a Pagar"></Column>
            </DataTable>
        </div>
    )
}

export default EntradasTable;