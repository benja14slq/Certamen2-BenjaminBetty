import { useEffect, useRef, useState } from "react"
import EntradaForm from "../components/EntradaForm"
import { guardarEntrada, obtenerEntradas } from "../services/EntradasServices";
import { Toast } from 'primereact/toast';
import EntradasTable from "../components/EntradasView";
import SansamarkToolbar from "../components/SansamarkToolbar";

const EntradaContainer = () => {

    const toast = useRef(null);
    const [entradas, setEntadas] = useState([]);

    useEffect(() => {
        setEntadas(obtenerEntradas())
    } , []);

    const handleEntradaCreate = (entrada) => {
        guardarEntrada(entrada);
        setEntadas(obtenerEntradas());
        toast.current.show({severity:'success', summary: 'Entrada Comprada', detail:'La entrada se ha comprado correctamente', life: 3000});
    }

    return (
        <>
            <Toast ref={toast}></Toast>
            <SansamarkToolbar></SansamarkToolbar>
            <div className="row mt-5">
                <div className='col'>
                    <div className="row">
                        <div className="col col-md-4">
                            <EntradaForm onGuardarEntrada={handleEntradaCreate}></EntradaForm>
                        </div>
                        <div className="col col-md-8">
                            <EntradasTable entradas={entradas}></EntradasTable>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default EntradaContainer