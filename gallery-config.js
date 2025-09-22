// Configuração da Galeria de Fotos
// Este arquivo deve ser atualizado sempre que novas fotos forem adicionadas às pastas dos projetos

const GALLERY_CONFIG = {
    'aulas-violao': {
        name: 'Aulas de Violão',
        images: [
            'projetos/aulas-violao/violao.jpg',
            'projetos/aulas-violao/violao2.WEBP',
            'projetos/aulas-violao/violao2.jpg',
            'projetos/aulas-violao/violao2.jpg'
        ]
    },
    'informatica-basica': {
        name: 'Informática Básica',
        images: [
            // Adicione aqui os caminhos das fotos quando disponíveis
            // Exemplo: 'projetos/informatica-basica/foto1.jpg',
            // Exemplo: 'projetos/informatica-basica/foto2.jpg',
        ]
    },
    'funcional': {
        name: 'Funcional',
        images: [
            'projetos/funcional/1525352200233-treino-circuito.jpg',
            'projetos/funcional/af01813411b78f8446b746f5c6cc92ea.jpg',
            'projetos/funcional/images.jpeg',
            'projetos/funcional/treino-funcional-arena-litoral-1024x697.jpg'
        ]
    },
    'educacao-todos': {
        name: 'Educação para Todos',
        images: [
            // Adicione aqui os caminhos das fotos quando disponíveis
            // Exemplo: 'projetos/educacao-todos/foto1.jpg',
            // Exemplo: 'projetos/educacao-todos/foto2.jpg',
        ]
    },
    'alimentacao-solidaria': {
        name: 'Alimentação Solidária',
        images: [
            // Adicione aqui os caminhos das fotos quando disponíveis
            // Exemplo: 'projetos/alimentacao-solidaria/foto1.jpg',
            // Exemplo: 'projetos/alimentacao-solidaria/foto2.jpg',
        ]
    },
    'saude-comunitaria': {
        name: 'Saúde Comunitária',
        images: [
            // Adicione aqui os caminhos das fotos quando disponíveis
            // Exemplo: 'projetos/saude-comunitaria/foto1.jpg',
            // Exemplo: 'projetos/saude-comunitaria/foto2.jpg',
        ]
    }
};

// Função para adicionar fotos a um projeto específico
function addPhotosToProject(projectId, photoPaths) {
    if (GALLERY_CONFIG[projectId]) {
        GALLERY_CONFIG[projectId].images.push(...photoPaths);
        console.log(`Fotos adicionadas ao projeto ${projectId}:`, photoPaths);
    } else {
        console.error(`Projeto ${projectId} não encontrado`);
    }
}

// Função para obter todas as fotos de um projeto
function getProjectPhotos(projectId) {
    return GALLERY_CONFIG[projectId] ? GALLERY_CONFIG[projectId].images : [];
}

// Função para verificar se um projeto tem fotos
function hasProjectPhotos(projectId) {
    const photos = getProjectPhotos(projectId);
    return photos && photos.length > 0;
}

// Função para obter o nome do projeto
function getProjectName(projectId) {
    return GALLERY_CONFIG[projectId] ? GALLERY_CONFIG[projectId].name : 'Projeto';
}

// Exemplo de como adicionar fotos (descomente e modifique conforme necessário):
/*
// Adicionar fotos ao projeto de aulas de violão
addPhotosToProject('aulas-violao', [
    'projetos/aulas-violao/aula-01.jpg',
    'projetos/aulas-violao/alunos-praticando.jpg',
    'projetos/aulas-violao/apresentacao.jpg'
]);

// Adicionar fotos ao projeto de informática
addPhotosToProject('informatica-basica', [
    'projetos/informatica-basica/laboratorio.jpg',
    'projetos/informatica-basica/alunos-computador.jpg',
    'projetos/informatica-basica/certificados.jpg'
]);

// Adicionar fotos ao projeto de educação
addPhotosToProject('educacao-todos', [
    'projetos/educacao-todos/aula-reforco.jpg',
    'projetos/educacao-todos/distribuicao-material.jpg',
    'projetos/educacao-todos/bolsas-estudo.jpg'
]);

// Adicionar fotos ao projeto de alimentação
addPhotosToProject('alimentacao-solidaria', [
    'projetos/alimentacao-solidaria/distribuicao-cestas.jpg',
    'projetos/alimentacao-solidaria/refeicoes-comunidade.jpg',
    'projetos/alimentacao-solidaria/voluntarios-trabalhando.jpg'
]);

// Adicionar fotos ao projeto de saúde
addPhotosToProject('saude-comunitaria', [
    'projetos/saude-comunitaria/campanha-vacinacao.jpg',
    'projetos/saude-comunitaria/consultas-medicas.jpg',
    'projetos/saude-comunitaria/distribuicao-medicamentos.jpg'
]);
*/
 