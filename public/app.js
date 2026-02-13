const apiBase = '/api/messages';
const input = document.getElementById('messageInput');
const createBtn = document.getElementById('createBtn');
const sendBtn = document.getElementById('sendBtn');
const statusDiv = document.getElementById('status');
const container = document.getElementById('messagesContainer');

createBtn.addEventListener('click', () => {
  input.focus();
});

sendBtn.addEventListener('click', async () => {
  const text = input.value.trim();
  if (!text) return;

  statusDiv.textContent = 'Enviando...';

  const res = await fetch(apiBase, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });

  if (res.ok) {
    input.value = '';
    statusDiv.textContent = 'Mensaje enviado.';
    loadMessages();
  } else {
    statusDiv.textContent = 'Error al enviar.';
  }
});

async function loadMessages() {
  const res = await fetch(apiBase);
  const data = await res.json();
  renderMessages(data);
}

function renderMessages(messages) {
  container.innerHTML = '';
  messages.forEach((msg) => {
    const div = document.createElement('div');
    div.textContent = msg.text;

    div.addEventListener('click', () => {
      openEditMode(div, msg);
    });

    container.appendChild(div);
  });
}

function openEditMode(div, msg) {
  div.innerHTML = '';

  const editInput = document.createElement('input');
  editInput.type = 'text';
  editInput.value = msg.text;

  const saveBtn = document.createElement('button');
  saveBtn.textContent = 'Guardar';

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Eliminar';

  saveBtn.addEventListener('click', async () => {
    const newText = editInput.value.trim();
    if (!newText) return;

    const res = await fetch(`${apiBase}/${msg.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: newText }),
    });

    if (res.ok) {
      statusDiv.textContent = 'Mensaje actualizado.';
      loadMessages();
    } else {
      statusDiv.textContent = 'Error al actualizar.';
    }
  });

  deleteBtn.addEventListener('click', async () => {
    const res = await fetch(`${apiBase}/${msg.id}`, {
      method: 'DELETE',
    });

    if (res.ok) {
      statusDiv.textContent = 'Mensaje eliminado.';
      loadMessages();
    } else {
      statusDiv.textContent = 'Error al eliminar.';
    }
  });

  div.appendChild(editInput);
  div.appendChild(saveBtn);
  div.appendChild(deleteBtn);
}

loadMessages();
