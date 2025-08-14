// Dummy data per brief
const students = [
  { name: "amit sharma", age: 20, course: "computer science" },
  { name: "priya singh", age: 22, course: "information technology" },
  { name: "Ravi kumar", age: 19, course: "electronics" },
  { name: "Neha verma", age: 21, course: "mechanical" },
  { name: "sohan lal", age:23, course: "civil engineering" }
];

document.addEventListener("DOMContentLoaded", () => {
 
  const root = document.getElementById("app") || (() => {
    const d = document.createElement("div");
    d.id = "app";
    document.body.appendChild(d);
    return d;
  })();

  // Toolbar (buttons)
  const toolbar = document.createElement("div");
  toolbar.className = "toolbar";

  const btnBg = createButton("Toggle Background");
  const btnShow = createButton("Hide/Show Table");
  const btnFilter = createButton("Show Age > 20");

  toolbar.append(btnBg, btnShow, btnFilter);
  root.appendChild(toolbar);

  // Table container
  const tableWrap = document.createElement("div");
  root.appendChild(tableWrap);

  // State
  let isBlue = false;       // background toggle
  let isHidden = false;     // table visibility
  let isFiltered = false;   // filter toggle
  const original = students.slice();

  // Initial render
  renderTable(original);

  // Handlers
  btnBg.addEventListener("click", () => {
    // Toggle body background between #f8f9fa and #e0f7fa
    isBlue = !isBlue;
    document.body.style.backgroundColor = isBlue ? "#e0f7fa" : "#f8f9fa";
  });

  btnShow.addEventListener("click", () => {
    isHidden = !isHidden;
    tableWrap.classList.toggle("hidden", isHidden);
  });

  btnFilter.addEventListener("click", () => {
    isFiltered = !isFiltered;
    const data = isFiltered ? original.filter(s => s.age > 20) : original;
    btnFilter.textContent = isFiltered ? "Show All" : "Show Age > 20";
    renderTable(data);
  });

  // Helpers
  function createButton(label) {
    const b = document.createElement("button");
    b.className = "btn";
    b.textContent = label;
    return b;
  }

  function renderTable(data) {
    // Clear old content
    tableWrap.innerHTML = "";

    // Build table
    const table = document.createElement("table");
    table.className = "table";

    // Header
    const thead = document.createElement("thead");
    thead.innerHTML = `
      <tr>
        <th>Name</th>
        <th>Age</th>
        <th>Course</th>
      </tr>
    `;
    table.appendChild(thead);

    // Body
    const tbody = document.createElement("tbody");
    data.forEach(({ name, age, course }) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${escapeHtml(name)}</td>
        <td>${escapeHtml(String(age))}</td>
        <td>${escapeHtml(course)}</td>
      `;
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);

    tableWrap.appendChild(table);
  }

  // Basic HTML escaper to keep things safe if data changes later
  function escapeHtml(str) {
    return str
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }
});
