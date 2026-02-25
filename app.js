"use strict";

const VIRTUES = [
  { name: "Temperance", conditions: "Eat not to dullness, drink not to elevation." },
  { name: "Silence", conditions: "Speak not but what may benefit others or yourself; avoid trifling conversation." },
  { name: "Order", conditions: "Let all your things have their places; let each part of your business have its time." },
  { name: "Resolution", conditions: "Resolve to perform what you ought; perform without fail what you resolve." },
  { name: "Frugality", conditions: "Make no expense but to do good to others or yourself; i.e., waste nothing." },
  { name: "Industry", conditions: "Lose no time; be always employ'd in something useful; cut off all unnecessary actions." },
  { name: "Sincerity", conditions: "Use no hurtful deceit; think innocently and justly, and, if you speak, speak accordingly." },
  { name: "Justice", conditions: "Wrong none by doing injuries, or omitting the benefits that are your duty." },
  { name: "Moderation", conditions: "Avoid extremes; forbear resenting injuries so much as you think they deserve." },
  { name: "Cleanliness", conditions: "Tolerate no uncleanliness in body, clothes, or habitation." },
  { name: "Tranquility", conditions: "Be not disturbed at trifles, or at accidents common or unavoidable." },
  { name: "Chastity", conditions: "Rarely use venery but for health or offspring, never to dullness, weakness, or the injury of your own or another's peace or reputation." },
  { name: "Humility", conditions: "Imitate Jesus and Socrates." },
];

const STORAGE_KEY = "13virtues";

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function loadStatuses() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && saved.date === todayKey()) {
      return saved.statuses;
    }
  } catch {
    // corrupt data — start fresh
  }
  return VIRTUES.map(() => true);
}

function saveStatuses(statuses) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    date: todayKey(),
    statuses,
  }));
}

function render() {
  const statuses = loadStatuses();
  const tbody = document.getElementById("virtues-list");
  tbody.innerHTML = "";

  VIRTUES.forEach((virtue, i) => {
    const tr = document.createElement("tr");

    const statusTd = document.createElement("td");
    const btn = document.createElement("button");
    btn.className = statuses[i] ? "toggle kept" : "toggle broken";
    btn.textContent = statuses[i] ? "Kept" : "BROKEN";
    btn.addEventListener("click", () => {
      statuses[i] = !statuses[i];
      saveStatuses(statuses);
      btn.className = statuses[i] ? "toggle kept" : "toggle broken";
      btn.textContent = statuses[i] ? "Kept" : "BROKEN";
    });
    statusTd.appendChild(btn);

    const nameTd = document.createElement("td");
    nameTd.textContent = virtue.name;

    const condTd = document.createElement("td");
    condTd.textContent = virtue.conditions;

    tr.append(statusTd, nameTd, condTd);
    tbody.appendChild(tr);
  });

  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  document.getElementById("day-of-week").textContent = dayNames[new Date().getDay()];
}

document.addEventListener("DOMContentLoaded", render);
