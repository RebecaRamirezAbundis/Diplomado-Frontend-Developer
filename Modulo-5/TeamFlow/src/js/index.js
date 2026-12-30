import '../scss/styles.scss';

import tasks from '../../data/tasks.json';
import team from '../../data/team.json';
import appConfig from '../../config/app.yaml';

import Chart from 'chart.js/auto';
 
// Mostrar el mensaje de bienvenida
document.getElementById('welcome-title').textContent =
  appConfig.dashboard.welcome;

// Calcular estadísticas
const total = tasks.length;

const pending = tasks.filter(
  task => task.status === 'Pendiente'
).length;

const progress = tasks.filter(
  task => task.status === 'En progreso'
).length;

const completed = tasks.filter(
  task => task.status === 'Completada'
).length;

// Mostrar estadísticas en pantalla
document.getElementById('total-tasks').textContent = total;
document.getElementById('pending-tasks').textContent = pending;
document.getElementById('progress-tasks').textContent = progress;
document.getElementById('completed-tasks').textContent = completed;

// Mostrar tareas
const tasksContainer = document.getElementById('tasks-container');

tasks.forEach(task => {
  const card = document.createElement('article');

  card.className = 'task-card';

  card.innerHTML = `
    <h3>${task.title}</h3>
    <p>${task.description}</p>
    <p>Responsable: ${task.responsible}</p>
    <p>Prioridad: ${task.priority}</p>
    <span class="task-status">${task.status}</span>
  `;

  tasksContainer.appendChild(card);
});

// Mostrar integrantes
const teamContainer = document.getElementById('team-container');

team.forEach(member => {
  const card = document.createElement('article');

  card.className = 'member-card';

  card.innerHTML = `
    <h3>${member.name}</h3>
    <p>${member.role}</p>
  `;

  teamContainer.appendChild(card);
});

// Crear gráfica de tareas
const chartCanvas = document.getElementById('tasks-chart');

new Chart(chartCanvas, {
  type: 'doughnut',

  data: {
    labels: ['Pendientes', 'En progreso', 'Completadas'],

    datasets: [{
      data: [pending, progress, completed],
      backgroundColor: ['#F2B66D', '#7CADD9', '#6558D3']
    }]
  },

  options: {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  }
});

// Registrar Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js')
      .then(() => console.log('Service Worker registrado'))
      .catch(error => console.error('Error al registrar:', error));
  });
}