function gerarTicket() {

    const nome = document.getElementById("input-nome").value.trim();

    if (nome.length < 3) {
        alert("Nome deve ter pelo menos 3 caracteres.");
        return;
    }

    const partes = nome.split(" ");
    const primeiro = partes[0];
    const ultimo = partes[partes.length - 1];

    const hoje = new Date();
    const prazo = new Date();

    const urgencia = document.getElementById("select-urgencia").value;

    let dias;

    if (urgencia === "alta") {
        dias = 2;
    } else if (urgencia === "media") {
        dias = 7;
    } else {
        dias = 10;
    }

    prazo.setDate(hoje.getDate() + dias);

    document.getElementById("out-nome").innerText =
        primeiro + " " + ultimo;

    document.getElementById("out-data").innerText =
        hoje.toLocaleDateString("pt-BR");

    document.getElementById("out-prazo").innerText =
        prazo.toLocaleDateString("pt-BR");

    document.getElementById("ticket").style.display = "block";
}