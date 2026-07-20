const form = document.querySelector('#form-tarefa');
const campo = document.querySelector('#nova-tarefa');
const lista = document.querySelector('#lista-tarefas');
const contador = document.querySelector('#contador');
const limpar = document.querySelector('#limpar');

let tarefas = JSON.parse(localStorage.getItem('tarefasOrganizaFacil')) || [];

function salvar() {
  localStorage.setItem('tarefasOrganizaFacil', JSON.stringify(tarefas));
}

function renderizar() {
  lista.innerHTML = '';

  tarefas.forEach((tarefa, indice) => {
    const item = document.createElement('li');
    if (tarefa.concluida) item.classList.add('concluida');

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = tarefa.concluida;
    check.setAttribute('aria-label', 'Marcar tarefa como concluída');
    check.addEventListener('change', () => {
      tarefas[indice].concluida = check.checked;
      salvar();
      renderizar();
    });

    const texto = document.createElement('span');
    texto.textContent = tarefa.texto;

    const excluir = document.createElement('button');
    excluir.textContent = 'Excluir';
    excluir.className = 'excluir';
    excluir.addEventListener('click', () => {
      tarefas.splice(indice, 1);
      salvar();
      renderizar();
    });

    item.append(check, texto, excluir);
    lista.appendChild(item);
  });

  const pendentes = tarefas.filter(tarefa => !tarefa.concluida).length;
  contador.textContent = `${pendentes} ${pendentes === 1 ? 'tarefa pendente' : 'tarefas pendentes'}`;
}

form.addEventListener('submit', evento => {
  evento.preventDefault();
  const texto = campo.value.trim();
  if (!texto) return;
  tarefas.push({ texto, concluida: false });
  campo.value = '';
  salvar();
  renderizar();
});

limpar.addEventListener('click', () => {
  tarefas = tarefas.filter(tarefa => !tarefa.concluida);
  salvar();
  renderizar();
});

renderizar();
