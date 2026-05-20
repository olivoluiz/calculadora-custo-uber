const form = document.getElementById("form");
const resultado = document.getElementById("resultado");

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const distancia = Number(document.getElementById("distancia").value);
  const consumo = Number(document.getElementById("consumo").value);
  const preco = Number(document.getElementById("preco").value);
  const valor = Number(document.getElementById("valor").value);
  const pessoas = Number(document.getElementById("pessoas").value);

  if (distancia <= 0 || consumo <= 0 || preco <= 0 || valor <= 0 || pessoas <= 0) {
    resultado.classList.remove("hidden");
    resultado.innerHTML = "<p>Preencha todos os campos com valores válidos.</p>";
    return;
  }

  const litros = distancia / consumo;
  const custoCombustivel = litros * preco;
  const lucroEstimado = valor - custoCombustivel;
  const valorPorPessoa = valor / pessoas;

  resultado.classList.remove("hidden");
  resultado.innerHTML = `
    <p><strong>Litros usados:</strong> ${litros.toFixed(2)} L</p>
    <p><strong>Custo de combustível:</strong> ${formatarMoeda(custoCombustivel)}</p>
    <p><strong>Lucro estimado:</strong> ${formatarMoeda(lucroEstimado)}</p>
    <p><strong>Valor por pessoa:</strong> ${formatarMoeda(valorPorPessoa)}</p>
  `;
});
