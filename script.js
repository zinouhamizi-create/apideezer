// 1. SÉLECTIONNER LES ÉLÉMENTS HTML
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsDiv = document.getElementById('results');

// 2. AJOUTER L'ÉCOUTEUR D'ÉVÉNEMENT (Le clic)
searchBtn.addEventListener('click', () => {
    const query = searchInput.value; // On récupère ce que l'utilisateur a écrit
    if (query.trim() !== "") { // Si ce n'est pas vide
        searchMusic(query); // On lance la fonction de recherche
    }
});

// On permet aussi de valider avec la touche "Entrée"
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const query = searchInput.value;
        if (query.trim() !== "") searchMusic(query);
    }
});

// 3. LA FONCTION QUI DISCUTE AVEC DEEZER (API)
async function searchMusic(query) {
    // On affiche un petit message de chargement
    resultsDiv.innerHTML = '<p style="text-align:center;">Recherche en cours...</p>';

    try {
        // --- EXPLICATION TECHNIQUE ---
        // L'URL de base de Deezer est : https://api.deezer.com/search?q=TON_TEXTE
        // Mais les navigateurs bloquent souvent ça (CORS Policy).
        // On utilise donc un "Proxy" (corsproxy.io) qui fait la demande pour nous.
        // encodeURIComponent permet de transformer les espaces en %20 pour l'URL.
        
        const url = `https://corsproxy.io/?` + encodeURIComponent(`https://api.deezer.com/search?q=${query}`);
        
        // 'fetch' va chercher les données. 'await' dit : "Attends la réponse avant de continuer"
        const response = await fetch(url);
        
        // On transforme la réponse brute en JSON (un objet utilisable en JS)
        const data = await response.json();

        // Une fois qu'on a les données, on les affiche
        displayResults(data.data); // Deezer renvoie les résultats dans un tableau appelé 'data'

    } catch (error) {
        console.error("Erreur:", error);
        resultsDiv.innerHTML = '<p style="text-align:center; color:red;">Une erreur est survenue lors de la recherche.</p>';
    }
}

// 4. LA FONCTION QUI AFFICHE LES RÉSULTATS (DOM)
function displayResults(songs) {
    // On vide la zone de résultats précédente
    resultsDiv.innerHTML = '';

    if (songs.length === 0) {
        resultsDiv.innerHTML = '<p>Aucun résultat trouvé.</p>';
        return;
    }

    // On boucle sur chaque chanson trouvée
    songs.forEach(song => {
        // On crée une div pour la carte
        const card = document.createElement('div');
        card.classList.add('music-card');

        // On remplit le HTML de la carte
        // song.album.cover_medium : l'image de l'album
        // song.title : le titre
        // song.artist.name : le nom de l'artiste
        // song.preview : l'URL de l'extrait audio MP3
        card.innerHTML = `
            <img src="${song.album.cover_medium}" alt="${song.title}">
            <div class="music-info">
                <h3>${song.title}</h3>
                <p>${song.artist.name}</p>
                <audio controls src="${song.preview}"></audio>
            </div>
        `;

        // On ajoute la carte dans la grille
        resultsDiv.appendChild(card);
    });
}