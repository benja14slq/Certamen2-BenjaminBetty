const localKey = "entradas_list";

const guardarEntrada = (entrada) => {
    let lista = []; 
    const data = localStorage.getItem(localKey);
    if(data != null){ 
        lista = JSON.parse(data); 
    }
    lista = [...lista, entrada]; 
    localStorage.setItem(localKey, JSON.stringify(lista)); 
}

const obtenerEntradas = () => {
    const data = localStorage.getItem(localKey); 
    if (data != null){ 
        return JSON.parse(data);
    }
    return []; 
}



export { guardarEntrada, obtenerEntradas };