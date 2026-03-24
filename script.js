// Array de objetos com os dados solicitados
const meusProjetos = [
    {
        titulo: "Tela Inicial - App Imobiliário",
        descricao: "Protótipo de alta fidelidade desenvolvido no Figma para gestão de imóveis.",
        link: "https://www.figma.com/make/HrFRBhWH8ANjWOD4ZegL9k/Tela-inicial-aplicativo-imobili%C3%A1rio?t=bnOiKJMEasvSkgUp-20&fullscreen=1"
    },
    {
        titulo: "Design de Apresentação",
        descricao: "Projeto visual criado no Canva focado em UX/UI e identidade visual.",
        link: ""
    }
];

// Função para renderizar os projetos na tela
function renderizarProjetos() {
    const container = document.getElementById('lista-projetos');
    
    meusProjetos.forEach(projeto => {
        const card = document.createElement('div');
        card.className = 'card';
        
        card.innerHTML = `
            <h3>${projeto.titulo}</h3>
            <p>${projeto.descricao}</p>
            <a href="${projeto.link}" target="_blank">Ver Projeto</a>
        `;
        
        container.appendChild(card);
    });
}

// Executa a função ao carregar a página
window.onload = renderizarProjetos;