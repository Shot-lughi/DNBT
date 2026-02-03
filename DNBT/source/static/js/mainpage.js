function toggleDropdown() {
    const menu = document.getElementById("logoutMenu");

    if (menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}
 
function gotopage1(){
    window.location.href = "/notes";
}

function gotopage2(){
    window.location.href = "/todolist";
}

function gotopage3(){
    window.location.href = "/timer";
}

function gotopage4(){
    window.location.href = "/moodtracker";
}

function gotopage5(){
    window.location.href = "/fortune";
} 

//confirm password validation

document.addEventListener("DOMContentLoaded", () => {
  // Find all password inputs on the page
  const passwordInputs = document.querySelectorAll('input[type="password"]');
  if (!passwordInputs.length) return;

  passwordInputs.forEach((input) => {
    // Avoid adding twice if page reloads or script runs again
    if (input.dataset.eyeAdded === "1") return;
    input.dataset.eyeAdded = "1";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pw-toggle";
    btn.textContent = "👁";

    // Put button right after the input (so your existing CSS can target it)
    input.insertAdjacentElement("afterend", btn);

    btn.addEventListener("click", () => {
      input.type = input.type === "password" ? "text" : "password";
    });
  });
});





// note input create/save functionality
const KEY = "dnbt_notes";

const getNotes = () => JSON.parse(localStorage.getItem(KEY) || "[]");
const setNotes = (notes) => localStorage.setItem(KEY, JSON.stringify(notes));

document.addEventListener("DOMContentLoaded", () => {
  const addBtn = document.getElementById("addNoteBtn");
  const noteInputs = document.getElementById("noteInputs");
  const notesList = document.getElementById("notesList");
  const noteTpl = document.getElementById("noteTemplate");
  const savedTpl = document.getElementById("savedNoteTemplate");
  if (!addBtn) return;

  const render = () => {
    notesList.innerHTML = "";
    getNotes().forEach(t => {
      const n = savedTpl.content.cloneNode(true);
      n.querySelector(".note-item").textContent = t;
      notesList.appendChild(n);
    });
  };

  addBtn.onclick = () => {
    const row = noteTpl.content.cloneNode(true);
    const div = row.querySelector(".note-row");
    const input = row.querySelector(".note-input");

    row.querySelector(".save-btn").onclick = () => {
      const t = input.value.trim();
      if (!t) return;
      setNotes([...getNotes(), t]);
      div.remove();
      render();
    };

    noteInputs.appendChild(row);
    input.focus();
  };

  render();
});



// note delete icon functionality
document.addEventListener("DOMContentLoaded", () => {
  const KEY = "dnbt_notes_text";

  const addBtn = document.getElementById("addNoteBtn");
  const noteInputs = document.getElementById("noteInputs");
  const notesList = document.getElementById("notesList");
  const noteTpl = document.getElementById("noteTemplate");
  const savedTpl = document.getElementById("savedNoteTemplate");
  if (!addBtn) return;

  function getText() {
    return localStorage.getItem(KEY) || "";
  }

  function setText(t) {
    localStorage.setItem(KEY, t);
  }

  function render() {
    notesList.innerHTML = "";

    const lines = getText().split("\n").filter(line => line.trim() !== "");

    lines.forEach((text, i) => {
      const node = savedTpl.content.cloneNode(true);
      node.querySelector(".note-text").textContent = text;

      node.querySelector(".note-delete").onclick = () => {
        lines.splice(i, 1);
        setText(lines.join("\n"));
        render();
      };

      notesList.appendChild(node);
    });
  }

  addBtn.onclick = () => {
    const row = noteTpl.content.cloneNode(true);
    const div = row.querySelector(".note-row");
    const input = row.querySelector(".note-input");
    const save = row.querySelector(".save-btn");

    save.onclick = () => {
      const text = input.value.trim();
      if (!text) return;

      const current = getText();
      setText(current ? (current + "\n" + text) : text);

      div.remove(); 
      render();
    };

    noteInputs.appendChild(row);
    input.focus();
  };

  render();
});


// timer finish overlay functionality
document.addEventListener("DOMContentLoaded", () => {
  const start = document.getElementById("startBtn");
  if (!start) return; 

  const h = document.getElementById("hours");
  const m = document.getElementById("minutes");
  const s = document.getElementById("seconds");
  const display = document.getElementById("display");

  const timerBox = document.getElementById("timerBox");
  const overlay = document.getElementById("finishOverlay");
  const close = document.getElementById("closeOverlayBtn");

  const stop = document.getElementById("stopBtn");
  const reset = document.getElementById("resetBtn");

  let total = 0;
  let interval = null;

  function show() {
    const hh = String(Math.floor(total / 3600)).padStart(2, "0");
    const mm = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
    const ss = String(total % 60).padStart(2, "0");
    display.textContent = hh + ":" + mm + ":" + ss;
  }

  start.onclick = () => {
    if (interval) return;

    total =
      (Number(h.value) || 0) * 3600 +
      (Number(m.value) || 0) * 60 +
      (Number(s.value) || 0);

    if (total <= 0) return;

    show();

    interval = setInterval(() => {
      total--;
      show();

      if (total <= 0) {
        clearInterval(interval);
        interval = null;
        timerBox.classList.add("hidden");
        overlay.classList.remove("hidden");
      }
    }, 1000);
  };

  stop.onclick = () => {
    clearInterval(interval);
    interval = null;
  };

  reset.onclick = () => {
    clearInterval(interval);
    interval = null;
    total = 0;
    h.value = 0; m.value = 0; s.value = 0;
    show();
  };

  close.onclick = () => {
    overlay.classList.add("hidden");
    timerBox.classList.remove("hidden");
    clearInterval(interval);
    interval = null;
    total = 0;
    show();
  };

  show(); 
});
