//API do VIACEP

document.getElementById("cep").addEventListener("blur", (evento)=>{
    const elemento = evento.target;
    const cepInformado = elemento.value;

    if(!(cepInformado.length === 8))
        return;
    
    
    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data => {
            if(!data.erro){
                    document.getElementById(`logradouro`).value = data.logradouro;
                    document.getElementById(`bairro`).value = data.bairro;
                    document.getElementById(`cidade`).value = data.localidade;
                    document.getElementById(`estado`).value = data.estado;

            } else {
                alert("Cep não foi encontrado")
            }
        })
        .catch(error => console.error("Não foi possível encontrar o cep", error));


})

//API do WebStorage
function salvarFormulario(){
const dados = {
    cep: document.getElementById(`cep`).value,
    logradouro: document.getElementById(`logradouro`).value,
    bairro: document.getElementById(`bairro`).value,
    cidade: document.getElementById(`cidade`).value,
    estado: document.getElementById(`estado`).value,
    numero: document.getElementById(`numero`).value,
};
localStorage.setItem(`formulario`, JSON.stringify(dados));
}

["cep", "logradouro","bairro", "cidade", "estado", "numero"].forEach(id => {
  document.getElementById(id).addEventListener("input", salvarFormulario);
});

document.addEventListener("DOMContentLoaded", function(){
        const dadosSalvos = JSON.parse(localStorage.getItem(`formulario`));
    if (dadosSalvos) {
        document.getElementById(`cep`).value = dadosSalvos.cep || "";
        document.getElementById(`logradouro`).value = dadosSalvos.logradouro || "";
        document.getElementById(`bairro`).value = dadosSalvos.bairro || "";
        document.getElementById(`cidade`).value = dadosSalvos.cidade || "";
        document.getElementById(`estado`).value = dadosSalvos.estado || "";
        document.getElementById(`numero`).value = dadosSalvos.numero || "";
    }
});
