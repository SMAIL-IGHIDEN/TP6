// 1. Créer une div et un paragraphe
const div = document.createElement('div');
div.id = 'container';

const p = document.createElement('p');
p.textContent = 'Ceci est un paragraphe';

div.appendChild(p);
document.body.appendChild(div);

// 2. Modifier le texte du paragraphe
p.textContent = 'Le texte a été modifié';

// 3. Modifier le style CSS du paragraphe
p.style.backgroundColor = 'lightblue';
p.style.textAlign = 'center';

// 4. Ajouter un événement click sur la div
div.addEventListener('click', function () {
  p.textContent = 'Un clic a été détecté';
});
