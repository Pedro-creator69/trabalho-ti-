function carregar(){
fetch('crud.php?action=read')
.then(r=>r.json())
.then(dados=>{
const tabela = document.getElementById('tabela');
tabela.innerHTML = '';
dados.forEach(linha=>{
tabela.innerHTML += `
<tr>
<td>${linha.id}</td>
<td>${linha.nome}</td>
<td>${linha.email}</td>
<td>
<button class="edit-btn" onclick="editar(${linha.id}, '${linha.nome}', '${linha.email}')">Editar</button>
<button class="delete-btn" onclick="deletar(${linha.id})">Excluir</button>
</td>
</tr>`;
});
});
}
carregar();


form.addEventListener('submit', e => {
e.preventDefault();
const id = document.getElementById('id').value;
const nome = document.getElementById('nome').value;
const email = document.getElementById('email').value;


fetch('crud.php',{
method:'POST',
headers:{'Content-Type':'application/json'},
body: JSON.stringify({id, nome, email})
}).then(()=>{
form.reset();
document.getElementById('id').value='';
carregar();
});
});


function editar(id,nome,email){
document.getElementById('id').value=id;
document.getElementById('nome').value=nome;
document.getElementById('email').value=email;
}


function deletar(id){
fetch('crud.php?action=delete&id='+id)
.then(()=>carregar());
}