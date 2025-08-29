const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
let currentMonth = new Date().getMonth(); // Mês atual
let currentYear = new Date().getFullYear(); // Ano atual
let currentDay = new Date().getDate(); // Dia atual

// Função para alterar o mês
function changeMonth(direction) {
    currentMonth += direction;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    } else if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar();
}

// Função para renderizar o calendário
function renderCalendar() {
    const daysContainer = document.getElementById("days");
    const monthYearDisplay = document.getElementById("month-year");

    // Ajustando o número de dias no mês
    const daysInCurrentMonth = daysInMonth[currentMonth];
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

    // Definir o nome do mês e ano no título
    monthYearDisplay.textContent = `${monthNames[currentMonth]} ${currentYear}`;

    // Limpar o conteúdo anterior
    daysContainer.innerHTML = '';

    // Preencher espaços antes do primeiro dia do mês
    for (let i = 0; i < firstDayOfMonth; i++) {
        const emptyDay = document.createElement("div");
        daysContainer.appendChild(emptyDay);
    }

    // Preencher os dias do mês
    for (let i = 1; i <= daysInCurrentMonth; i++) {
        const dayElement = document.createElement("div");
        dayElement.classList.add("day");
        dayElement.textContent = i;

        // Marcar o dia atual
        if (i === currentDay && currentMonth === new Date().getMonth() && currentYear === new Date().getFullYear()) {
            dayElement.classList.add("today");
        }

        daysContainer.appendChild(dayElement);
    }
}

// Inicializar o calendário
renderCalendar();
