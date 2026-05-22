function calcular() {
    // Pegando os valores digitados
    const cultura = document.getElementById('cultura').value;
    const area = parseFloat(document.getElementById('area').value);
    const insetos = parseFloat(document.getElementById('insetos').value);
    const resDiv = document.getElementById('resultado');
    const titulo = document.getElementById('tituloResultado');
    const texto = document.getElementById('textoResultado');
    const dicas = document.getElementById('dicasMIP');

    // Validação básica
    if (isNaN(area) || isNaN(insetos)) {
        alert("Por favor, preencha todos os campos corretamente.");
        return;
    }

    // Lógica de Limite de Dano (Exemplo técnico real)
    // Soja: 20 lagartas por metro | Milho: 10% de plantas com dano
    let limite = (cultura === 'soja') ? 20 : 10;
    let dosePorHectare = 0.5; 
    
    resDiv.style.display = 'block';

    if (insetos < limite) {
        // CASO SUSTENTÁVEL
        resDiv.className = 'seguro';
        titulo.innerText = "✅ Equilíbrio Mantido";
        texto.innerText = `A infestação está em ${insetos} unidades, abaixo do limite de ${limite}. O ecossistema está em equilíbrio e a produção não está em risco.`;
        dicas.innerHTML = `
            <strong>Ação Recomendada:</strong><br>
            • <b>Não aplicar veneno:</b> Economize recursos e proteja o solo.<br>
            • <b>Monitoramento:</b> Repita a contagem em 5 dias.<br>
            • <b>Biodiversidade:</b> Suas joaninhas e tesourinhas estão trabalhando por você!
        `;
    } else {
        // CASO DE INFESTAÇÃO
        resDiv.className = 'alerta';
        let totalDose = area * dosePorHectare;
        titulo.innerHTML = "<strong>⚠️ Nível de Alerta Econômico</strong>";
        texto.innerHTML = `<strong>A infestação atingiu o nível crítico. Para evitar perda da safra em ${area} hectares, a intervenção é necessária.</strong>`;
        dicas.innerHTML = `
            <strong>Plano de Ação:</strong><br>
            • <b>Dose Calculada:</b> Aplique no máximo ${totalDose.toFixed(2)} Litros.<br>
            • <b>Opção Biológica:</b> Tente usar defensivos biológicos (BT) para preservar abelhas.<br>
            • <b>Tecnologia:</b> Verifique se não há vento forte para evitar a deriva do produto.
        `;
    }
}
