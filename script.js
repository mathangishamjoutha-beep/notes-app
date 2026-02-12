const API = "http://localhost:5000/api/notes";
let allNotes = [];

async function loadNotes(){
  const res = await fetch(API);
  allNotes = await res.json();
  renderNotes(allNotes);
}
function renderNotes(notes){
  document.getElementById("notes").innerHTML =
    notes.map(n => `
      <div class="note">
        <h3>${n.title}</h3>
        <p>${n.content}</p>
        <small>${new Date(n.date).toLocaleString()}</small><br>
        <button onclick="deleteNote(${n.id})">Delete</button>
      </div>
    `).join("");
}
async function addNote(){
  await fetch(API,{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      title:title.value,
      content:content.value
    })
  });

  title.value="";
  content.value="";
  loadNotes();
}
async function deleteNote(id){
  await fetch(`${API}/${id}`,{method:"DELETE"});
  loadNotes();
}
function searchNotes(){
  const query = search.value.toLowerCase();
  const filtered = allNotes.filter(n =>
    n.title.toLowerCase().includes(query) ||
    n.content.toLowerCase().includes(query)
  );
  renderNotes(filtered);
}

loadNotes();
