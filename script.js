// =====================================================
//  CODE FOURNI : tu n'as pas besoin de le modifier
// =====================================================

// Le tableau qui contiendra les 151 premiers Pokémon.
// Chaque Pokémon est un objet :
// { id: 1, name: 'bulbasaur', image: 'https://…', types: 'grass, poison', attack: 49, ability: 'overgrow', height: 0.7, weight: 6.9 }
let pokemons;

const requetes = [];
for (let i = 1; i <= 151; i++) {
  requetes.push(
    fetch(`https://pokeapi.co/api/v2/pokemon/${i}`).then((res) => res.json()),
  );
}

Promise.all(requetes).then((resultats) => {
  pokemons = resultats.map((data) => ({
    id: data.id,
    name: data.name,
    image: data.sprites.front_default,
    types: data.types.map((t) => t.type.name).join(", "),
    attack: data.stats[1].base_stat, // puissance d'attaque
    ability: data.abilities[0].ability.name, // nom de la capacité
    height: data.height / 10, // en mètres
    weight: data.weight / 10, // en kilogrammes
  }));

  afficherPokemons(pokemons);
});

// =====================================================
//  À TOI DE JOUER (suis les étapes du README)
// =====================================================

// Sélectionner le conteneur qui va accueillir la liste des pokémons
// (stocke-le dans une variable nommée pokedex : c'est le nom utilisé dans le README)
let pokedex = document.getElementById('pokedex');


// Cette fonction est appelée automatiquement quand les Pokémon sont chargés.
function afficherPokemons(pokemons) {
  // ÉTAPE 5 (tri) : on vide le conteneur pour éviter les doublons quand on trie
  
   pokedex.innerHTML = '';
  
  // ÉTAPE 1 : regarde dans la console (F12) ce que contient "pokemons"
  console.log(pokemons);

  // ÉTAPE 2 : affiche UNE carte, celle du premier Pokémon (pokemons[0])
  // On veut afficher son id - nom - image - type - attaque : - capacité :
  const pokemon = pokemons[0];
  let cardPokemon = `<div class="card">
    <button class="favorite-btn">★</button>
   <h2 class="card-title">#${pokemon.id}</h2>
   <p>${pokemon.name}</p>
   <img src="${pokemon.image}" alt="" class="card-image">
   <p>${pokemon.types}</p>
   <p>attaque : ${pokemon.attack}</p>
   <p>capacité : ${pokemon.ability}</p>
    </div>`
    // pokedex.insertAdjacentHTML("beforeend", cardPokemon);
  // Il faut également qu'elle ait un bouton de mise en favoris : <button class="favorite-btn">★</button>
  // -> Regarde bien style.css pour ajouter les classes adéquates

  // ÉTAPE 3 : remplace cette carte unique par une boucle forEach
  // pour afficher une carte par Pokémon
  
  pokemons.forEach(pokemon => {
     let classeFavori = '';
    if (getFavorites().includes(pokemon.id)) {
    classeFavori = 'is-favorite';
    }
    let cardPokemon = `<div class="card">
   
    <button class="favorite-btn ${classeFavori}" data-id="${pokemon.id}">★</button>
     <a href="pokemon.html?id=${pokemon.id}">
   <h2 class="card-title">#${pokemon.id}</h2>
   <p>${pokemon.name}</p>
   <img src="${pokemon.image}" alt="" class="card-image">
   <p>${pokemon.types}</p>
   <p>attaque : ${pokemon.attack}</p>
   <p>capacité : ${pokemon.ability}</p>
    </div>`
    pokedex.insertAdjacentHTML("beforeend", cardPokemon);
  });

  // ÉTAPE 6 : dans la carte, ajoute un lien <a href="pokemon.html?id=${pokemon.id}">
  // vers la page du Pokémon (voir le README), puis écris pokemon.js


  // ÉTAPE 4 (favoris) : une fois les cartes affichées, appelle activerFavoris() ici
activerFavoris()
}

// ÉTAPE 4 : clic sur l'étoile
function activerFavoris() {
  let buttonFavoris = document.querySelectorAll('.favorite-btn');
  buttonFavoris.forEach(button => {
    button.addEventListener('click', function() { 
    button.classList.toggle('is-favorite');
    
    const idPokemon = Number(button.dataset.id);
    let favoris = getFavorites();
    
    if (favoris.includes(idPokemon)) {
    const position = favoris.indexOf(idPokemon); // où se trouve-t-il dans le tableau ?
   favoris.splice(position, 1); // on retire 1 élément à cette position
   } else {
    favoris.push(idPokemon);
    }

  saveFavorites(favoris);
  });
  });
  // 1. Récupère tous les boutons avec la classe "favorite-btn" en utilisant querySelectorAll pour que le résultat soit un tableau
  // ( -> si getElementByClassname il faut convertir en tableau avec Array.from())
  // 2. Pour chaque bouton, ajoute un addEventListener('click', ...)
  // 3. Dans la fonction, bascule la classe "is-favorite" avec classList.toggle(...)

}

// ÉTAPE 5 : tri
// Les 3 boutons existent déjà dans index.html (ids : tri-id, tri-nom, tri-attaque).
// Pour chacun : getElementById + addEventListener('click', ...)
// puis pokemons.sort(...) et afficherPokemons(pokemons)
//   - nom     : (a, b) => a.name.localeCompare(b.name)
//   - attaque : (a, b) => b.attack - a.attack   (les plus forts en premier)
//   - id      : à toi de trouver ! (c'est un nombre, comme l'attaque, mais dans l'ordre croissant)
let buttonTriId = document.getElementById('tri-id');
buttonTriId.addEventListener('click', function() {
  pokemons.sort((a, b) => a.id - b.id);
 
  afficherPokemons(pokemons);
});
let buttonTriName = document.getElementById('tri-nom');

buttonTriName.addEventListener('click', function() {
  pokemons.sort((a, b) => a.name.localeCompare(b.name));
 
  afficherPokemons(pokemons);
});
let buttonTriAttack = document.getElementById('tri-attaque');
buttonTriAttack.addEventListener('click', function() {
  pokemons.sort((a, b) => b.attack - a.attack);
 
  afficherPokemons(pokemons);
});




// BONUS
// Voir les favoris 
const boutonFavoris = document.getElementById('voir-favoris');


boutonFavoris.addEventListener('click', function() {
    const favoris = getFavorites();
    const pokemonsFavoris = pokemons.filter((pokemon) => favoris.includes(pokemon.id));
    afficherPokemons(pokemonsFavoris);

    // Si la liste est vide, on affiche un message
    if (pokemonsFavoris.length === 0) {
        pokedex.innerHTML = '<li class="empty-message">Aucun favori pour le moment</li>';
    }
});

// On sélectionne le bouton Voir tous
const boutonVoirTous = document.getElementById('voir-tous');

boutonVoirTous.addEventListener('click', function() {
    // lors du clic sur le bouton Voir Tous, on déclenche le clic sur le bouton tri-id
    document.getElementById('tri-id').click();
});

// ### Montrer quel bouton est sélectionné

const boutons = document.querySelectorAll('.sort-buttons button:not(#voir-tous)');

boutons.forEach((bouton) => {
    bouton.addEventListener('click', () => {
        boutons.forEach((b) => b.classList.remove('active'));
        bouton.classList.add('active');

        // "Voir tous" n'est visible que si "Voir les favoris" est sélectionné
        if (bouton.id === 'voir-favoris') {
            boutonVoirTous.hidden = false;   // on affiche "Voir tous"
        } else {
            boutonVoirTous.hidden = true;    // on le cache
        }
    });
});

// supper bonus

document.getElementById('recherche').addEventListener('input', (event) => {
    const texte = event.target.value.toLowerCase();
    afficherPokemons(pokemons.filter((p) => p.name.includes(texte)));
});

// SUPER-BONUS (facultatif) - Filtrer par type

document.getElementById('filtre-type').addEventListener('input', (event) => {
    const texte = event.target.value.toLowerCase();
    afficherPokemons(pokemons.filter((p) => p.types.includes(texte)));
});
