const input = document.querySelector('#cpf')
const btn = document.querySelector('.button')

function validaCpf(v) {
    let cpf = v.value
    let cpfArray = String(cpf).split('').map(Number)
    let soma = 0
    let resto;

    for(let i = 0; i < 9; i++) {
        soma += cpf[i] * (10 - i) 
    }

    resto = soma % 11
    let dig1 = resto < 2 ? 0 : 11 - resto;

    soma = 0;

    for(let i = 0; i < 10; i++) {
        soma += cpf[i] * (11 - i)
    }
    resto = soma % 11;
    let dig2 = resto < 2 ? 0 : 11 - resto;

    return dig1 === Number(cpf[9]) && dig2 === Number(cpf[10])
}

btn.addEventListener('click', (e) => {
    e.preventDefault()
    
    if(validaCpf(input)) {
        
    }
})