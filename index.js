let myLeads = [];
const quotes = [
  "Great things take time. Keep going, one step at a time.",
  "Believe in yourself and all that you are.",
  "Every small step brings you closer to your dreams.",
  "Your future is created by what you do today.",
  "Don't stop until you are proud of yourself.",
  "Difficult roads often lead to beautiful destinations.",
  "You are stronger than you think.",
  "Progress is progress, no matter how small.",
  "Dream big, work hard, and stay humble.",
  "Every day is a new opportunity to begin again.",
  "Success starts with the decision to try.",
  "Be patient with yourself. Growth takes time.",
  "A little progress each day adds up to big results.",
  "Your only limit is the one you set for yourself.",
  "Keep learning, keep growing, and keep moving forward.",
  "The secret of getting ahead is getting started.",
  "Don't compare your journey with someone else's.",
  "Turn your challenges into opportunities.",
  "You don't have to be perfect to make progress.",
  "One day, your hard work will make sense.",
  "Stay focused on your goals, not your obstacles.",
  "Small beginnings can lead to great achievements.",
  "Be brave enough to start and strong enough to continue.",
  "Your dreams are worth the effort.",
  "Make today count.",
  "Every setback is a chance to come back stronger.",
  "Trust the process and believe in your journey.",
  "You are capable of more than you imagine.",
  "Keep going. Your story is still being written.",
  "A better tomorrow begins with what you do today.",
];

const inputEl = document.getElementById("input-el");
const inputBtn = document.getElementById("input-btn");
const ulEl = document.getElementById("ul-el");
const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"));
const deleteBtn = document.getElementById("delete-btn");
const tabBtn = document.getElementById("tab-btn");
const universityEl = document.getElementById("university-el");
const quoteEl = document.getElementById("quote-el");

const today = new Date();

const dayNumber = Math.floor(today.getTime() / (1000 * 60 * 60 * 24));

const quoteIndex = dayNumber % quotes.length;

quoteEl.textContent = quotes[quoteIndex];

inputBtn.addEventListener("click", function () {
  myLeads.push({ university: universityEl.value, link: inputEl.value });
  inputEl.value = "";
  universityEl.value = "";
  localStorage.setItem("myLeads", JSON.stringify(myLeads));
  render(myLeads);
});

tabBtn.addEventListener("click", function () {
  chrome.tabs.query(
    {
      active: true,
      currentWindow: true,
    },
    function (tabs) {
      myLeads.push({
        university: universityEl.value,
        link: tabs[0].url,
      });

      universityEl.value = "";

      localStorage.setItem("myLeads", JSON.stringify(myLeads));
      render(myLeads);
    },
  );
});

deleteBtn.addEventListener("dblclick", function () {
  localStorage.clear();
  myLeads = [];
  render(myLeads);
});

if (leadsFromLocalStorage) {
  myLeads = leadsFromLocalStorage;
  render(myLeads);
}

function render(leads) {
  let listItems = "";
  for (let i = 0; i < myLeads.length; i++) {
    listItems += `
    <li>
    <strong>${leads[i].university}</strong>
        <br>
    <a href = "${leads[i].link}" target = "_blank"> 
    ${leads[i].link}
    </a>
    <hr>
    </li>`;
  }

  ulEl.innerHTML = listItems;
}
