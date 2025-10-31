const API = 'https://jsonplaceholder.typicode.com/users';

const lista = document.getElementById('lista');
const detalhes = document.getElementById ('detalhes');
const inputBuscar = document.getElementById('inputBuscar');
const bntBuscar = document.getElementById ('bntBuscar');
const bntReset = document.getElementById('bntReset');

let usuario = [];

async function carregarUsuarios() {
    try {
        const resposta = await fetch(API);
        const dados = await resposta.json();
        usuarios = dados;
        mostrarLista (usuarios);
    } catch (error) {
        console.error("Erro ao carregar usuarios", error);
        lista.innerHTML = "<p>Erro ao carregar usuarios</p>"
    }
}

carregarUsuarios();

function mostrarLista(array){
    lista.innerHTML = "";
    array.map((usuario) => {
        const div = document.createElement('div');
        div.textContent = usuario.name; //Pode usar u.name
        div.textContent = usuario.email;
        div.className = 'usuario';
        div.onclick = () => mostrarDetalhes(usuario);
        lista.appendChild (div);
    })
}

bntBuscar = onclick = () => {
    const termo = inputBuscar.value.toLocaleLowerCase();
    const filtrados = usuarios.filter((u) => u.name.toLowerCase().includes(termo));
    mostrarLista (filtrados);
};

    bntReset.onclick = () => {
    inputBuscar.value = "";
    mostrarLista(usuarios);
}

function mostrarDetalhes(usuario) {
    detalhes.innerHTML =`
    <h2>${usuario.name}</h2>
    <p>Email: ${usuario.email}</h2>
    <p>Telefone: ${usuario.phone} </p>
    <p>Cidade: ${usuario.adress.city}</p> 
    `;
    lista.style.display = 'none';
    inputBuscar.style.display = 'none';
    bntBuscar.style.display = 'none';
    bntReset.style.dipslay ='none';
    document.getElementById('voltar').onclick = voltar
}

function voltarLista() {
    detalhes.innerHTML = '';
    lista.style.display = 'block';
    inputBuscar.style.display = 'inline';
    bntBuscar.style.display = 'inline';
    bntReset.style.display = 'inline';
    document.getElementById("voltar").style.display = 'none';
}