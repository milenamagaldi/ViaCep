const cepInput = document.getElementById('cepInput')
const buscarBtn = document.getElementById('buscarBtn')
const limparBtn = document.getElementById('limparBtn')
const resultado = document.getElementById('resultado')

buscarBtn.addEventListener('click', buscarCep)
limparBtn.addEventListener('click', limpar)
cepInput.addEventListener('keypress', function(e) {
    if(e.key === 'Enter') {
        buscarCep()
    }
})

function buscarCep() {
    let cep = cepInput.value
    
    if(cep.length !== 8) {
        resultado.innerHTML = '<p class="erro"> Digite 8 números</p>'
        return
    }

    resultado.innerHTML = '<p>Buscando...</p>'

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(res => res.json())
        .then(data => {
            if(data.erro) {
                resultado.innerHTML = '<p class="erro"> CEP não encontrado</p>'
                return
            }

            resultado.innerHTML = `
                <p><strong>CEP:</strong> ${data.cep}</p>
                <p><strong>Logradouro:</strong> ${data.logradouro}</p>
                <p><strong>Bairro:</strong> ${data.bairro}</p>
                <p><strong>Cidade:</strong> ${data.localidade}</p>
                <p><strong>UF:</strong> ${data.uf}</p>
            `
        })
        .catch(error => {
            resultado.innerHTML = '<p class="erro"> Erro ao buscar CEP</p>'
        })
}

function limpar() {
    cepInput.value = ''
    resultado.innerHTML = ''
    cepInput.focus()
}