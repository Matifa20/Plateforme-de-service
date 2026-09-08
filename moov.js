const services = [
    {
        id: "coiffure",
        name: "Salon de coiffure",
        description: "Coiffures mixtes, tresses, soins capillaires, coupes sur mesure et coiffures de cérémonie.",
        duration: "1 h",
        price: "15 000 FCFA"
    },
    {
        id: "photo",
        name: "Photographe professionnel",
        description: "Sessions shooting portrait, événements, reportages et couverture de projets.",
        duration: "2 h",
        price: "40 000 FCFA"
    },
    {
        id: "consultation",
        name: "Cabinet de consultation",
        description: "Conseils et accompagnement personnalisé en entreprise ou à titre personnel.",
        duration: "1 h 30",
        price: "25 000 FCFA"
    },
    {
        id: "technique",
        name: "Consultant technique",
        description: "Expertise en développement web, audit de code et solutions logicielles.",
        duration: "1 h",
        price: "30 000 FCFA"
    },
    {
        id: "reparation",
        name: "Service de réparation",
        description: "Dépannage informatique, smartphones et petit électroménager.",
        duration: "Variable",
        price: "Sur devis"
    },
    {
        id: "maquillage",
        name: "Maquillage professionnel",
        description: "Maquillage de jour, soirée, mariages et événements spéciaux.",
        duration: "1 h",
        price: "20 000 FCFA"
    }
];

function createServiceCard(service) {
    return `
        <li class="service-card" data-id="${service.id}">
            <h3>${service.name}</h3>
            <p>${service.description}</p>
            <span class="service-details">Durée : ${service.duration} — Prix : ${service.price}</span>
            <a href="reservation.html?service=${service.id}" class="btn-reserve">Réserver</a>
        </li>
    `;
}

function renderServices(servicesList = services) {
    const container = document.getElementById("services-container");
    if (!container) return;
    container.innerHTML = servicesList.map(createServiceCard).join("");
}

function findServiceById(id) {
    return services.find(service => service.id === id);
}

function filterByCategory(keyword) {
    const lowerKeyword = keyword.toLowerCase();
    return services.filter(service =>
        service.name.toLowerCase().includes(lowerKeyword) ||
        service.description.toLowerCase().includes(lowerKeyword)
    );
}

document.addEventListener("DOMContentLoaded", () => {
    renderServices();
});