// ============================================================
//  services/tasksService.js
//  ❌ Pas de JSX
//  ❌ Pas de useState / useEffect
//  ✅ Fonctions utilitaires asynchrones uniquement
//
//  Simule un backend JSON en mémoire.
//  Dans un vrai projet : remplacer fetch() par une vraie URL d'API.
// ============================================================

let _tasks = [
  {
    id: 1,
    title: "Réviser React Hooks",
    description: "useState, useEffect, useRef en profondeur",
    priority: "High",
    dueDate: "2026-02-22",
    isDone: false,
  },
  {
    id: 2,
    title: "Préparer la présentation",
    description: "Slides pour la démo client vendredi",
    priority: "High",
    dueDate: "2026-02-21",
    isDone: false,
  },
  {
    id: 3,
    title: "Lire la doc Tailwind",
    description: "Classes utilitaires avancées",
    priority: "Medium",
    dueDate: "2026-02-25",
    isDone: false,
  },
  {
    id: 4,
    title: "Faire du sport",
    description: "30 min de cardio minimum",
    priority: "Low",
    dueDate: "2026-02-20",
    isDone: true,
  },
];

let _nextId = 5;

// ── Récupère toutes les tâches ─────────────────────────────
export async function getItems() {
  await delay(300);
  return [..._tasks];
}

// ── Crée une nouvelle tâche ────────────────────────────────
export async function createItem(item) {
  await delay(200);
  const newTask = {
    ...item,
    id: _nextId++,
    isDone: false,
  };
  _tasks = [..._tasks, newTask];
  return newTask;
}

// ── Met à jour une tâche existante (par id) ────────────────
export async function updateItem(id, item) {
  await delay(200);
  _tasks = _tasks.map((t) => (t.id === id ? { ...t, ...item } : t));
  return _tasks.find((t) => t.id === id);
}

// ── Supprime une tâche (par id) ────────────────────────────
export async function deleteItem(id) {
  await delay(150);
  _tasks = _tasks.filter((t) => t.id !== id);
  return true;
}

// ── Helper interne ─────────────────────────────────────────
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
