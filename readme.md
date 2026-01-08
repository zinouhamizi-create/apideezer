🎵 MyMusicApp - Explorateur Musical

MyMusicApp est une application web simple et responsive permettant de rechercher des morceaux de musique, de visualiser les pochettes d'albums et d'écouter des extraits de 30 secondes grâce à l'API publique de Deezer.

🚀 Fonctionnalités

Recherche en temps réel : Recherchez par titre, artiste ou album.

Prévisualisation Audio : Lecteur audio intégré pour chaque résultat (extraits de 30s fournis par Deezer).

Interface Responsive : S'adapte aux mobiles et aux ordinateurs.

Mode Sombre : Interface moderne sur fond noir.

🛠️ Technologies Utilisées

HTML5 : Structure sémantique de la page.

CSS3 : Mise en page avec CSS Grid et Flexbox.

JavaScript (Vanilla) :

Utilisation de fetch et async/await pour les appels API.

Manipulation du DOM pour l'affichage dynamique des cartes.

API Deezer : Source des données musicales.

⚠️ Note Technique (CORS)

L'API Deezer n'autorisant pas nativement les requêtes directes depuis un navigateur client (Cross-Origin), ce projet utilise un proxy CORS (corsproxy.io) pour relayer les requêtes et éviter les erreurs de blocage.

📦 Comment l'installer ?

Clonez ce dépôt.

Ouvrez index.html dans votre navigateur.

C'est tout ! Pas d'installation npm nécessaire.

Projet réalisé dans le cadre d'un exercice d'apprentissage du développement Web.