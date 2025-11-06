let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
let typeCourant = 'revenu';

document.getElementById("transactionForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const description = document.getElementById("description").value.trim();
  const categorie = document.getElementById("categorie").value.trim();
  const montantInput = parseFloat(document.getElementById("montant").value);

  if (!description || !categorie || isNaN(montantInput)) return;

  const montant = typeCourant === 'depense' ? -Math.abs(montantInput) : Math.abs(montantInput);

  const transaction = {
    date: new Date().toLocaleString(),
    description,
    categorie,
    montant
  };

  transactions.push(transaction);
  localStorage.setItem('transactions', JSON.stringify(transactions));
  closeForm();
  render();
});

function openForm(type) {
  typeCourant = type;
  document.getElementById("formTitle").textContent = type === 'revenu' ? 'Ajouter un Revenu' : 'Ajouter une Dépense';
  document.getElementById("formModal").style.display = "flex";
}

function closeForm() {
  document.getElementById("formModal").style.display = "none";
  document.getElementById("transactionForm").reset();
}

function supprimerTransaction(index) {
  if (confirm("Voulez-vous supprimer cette transaction ?")) {
    transactions.splice(index, 1);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    render();
  }
}

function render() {
  const list = document.getElementById("transactionList");
  list.innerHTML = "";

  let total = 0, totalRevenu = 0, totalDepense = 0;

  transactions.forEach((t, index) => {
    const montantValide = typeof t.montant === 'number' && !isNaN(t.montant);
    if (!montantValide) return;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${t.date}</td>
      <td style="color:${t.montant < 0 ? 'red' : 'green'}">
        ${t.montant > 0 ? '+' : ''}${t.montant.toFixed(2)} €
      </td>
      <td>${t.categorie}</td>
      <td>${t.description}</td>
      <td><button class="btn-suppr" onclick="supprimerTransaction(${index})">Supprimer</button></td>
    `;
    list.appendChild(row);

    total += t.montant;
    if (t.montant > 0) totalRevenu += t.montant;
    else totalDepense += Math.abs(t.montant);
  });

  document.getElementById("budgetTotal").textContent = `${total.toFixed(2)} €`;
  document.getElementById("revenuMensuel").textContent = `${totalRevenu.toFixed(2)} €`;
  document.getElementById("depensesMensuelles").textContent = `${totalDepense.toFixed(2)} €`;

  renderChart(totalRevenu, totalDepense);
}

let chart;
function renderChart(revenus, depenses) {
  const ctx = document.getElementById('budgetChart').getContext('2d');
  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Revenus', 'Dépenses'],
      datasets: [{
        data: [revenus, depenses],
        backgroundColor: ['#2ecc71', '#e67e22']
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'bottom' }
      }
    }
  });
}

// Initial render
render();
