// task_0/js/main.ts

// 1) Define the Student interface
interface Student {
  firstName: string;
  lastName: string;
  age: number;
  location: string;
}

// 2) Create two students (typed)
const student1: Student = {
  firstName: "John",
  lastName: "Doe",
  age: 22,
  location: "Nakuru"
};

const student2: Student = {
  firstName: "Jane",
  lastName: "Smith",
  age: 21,
  location: "Nairobi"
};

// 3) studentsList array
const studentsList: Student[] = [student1, student2];

// 4) DOM rendering logic
// Ensure we run after DOM is ready
window.addEventListener("load", (): void => {
  // Create a container div and append to body
  const container: HTMLDivElement = document.createElement("div");
  container.setAttribute("id", "students-container");

  // Create a caption or heading
  const heading: HTMLHeadingElement = document.createElement("h1");
  heading.textContent = "Students List";
  container.appendChild(heading);

  // Create table element
  const table: HTMLTableElement = document.createElement("table");
  table.setAttribute("border", "1");
  table.style.borderCollapse = "collapse";
  table.style.width = "50%";

  // Create table header
  const thead: HTMLTableSectionElement = document.createElement("thead");
  const headerRow: HTMLTableRowElement = document.createElement("tr");

  const thName: HTMLTableCellElement = document.createElement("th");
  thName.textContent = "First Name";

  const thLocation: HTMLTableCellElement = document.createElement("th");
  thLocation.textContent = "Location";

  headerRow.appendChild(thName);
  headerRow.appendChild(thLocation);
  thead.appendChild(headerRow);
  table.appendChild(thead);

  // Create table body and populate rows from studentsList
  const tbody: HTMLTableSectionElement = document.createElement("tbody");

  studentsList.forEach((student: Student): void => {
    const row: HTMLTableRowElement = document.createElement("tr");

    const cellName: HTMLTableCellElement = document.createElement("td");
    cellName.textContent = student.firstName;

    const cellLocation: HTMLTableCellElement = document.createElement("td");
    cellLocation.textContent = student.location;

    row.appendChild(cellName);
    row.appendChild(cellLocation);
    tbody.appendChild(row);
  });

  table.appendChild(tbody);
  container.appendChild(table);

  // Append container to document body
  document.body.appendChild(container);
});
