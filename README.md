1. Installation et Exécution

a/ npm install ( pour node modules)
b/ npm run dev ( pour exécution projet)

2. Structure du projet

server.ts : Configuration principale du serveur Express + Socket.io
config/ : Configuration de la base de données
controllerBackOffice/ : Contrôleurs Express pour la gestion des routes
models/ : Modèles Mongoose (User, Article, Commentaire)
repositoryBackOffice/ : Partie services  (UserRepo, CommentaireRepo...)
routerBackoffice/ : Routes Express

3. Choix techniques

Express.js pour la gestion du serveur HTTP et API REST
Mongoose pour la gestion MongoDB avec des modèles et schémas
Socket.io pour les notifications en temps réel (commentaires, notifications utilisateurs)
JWT pour sécuriser les endpoints et gérer l’authentification (token dans Authorization header)
TypeScript pour la typage
Rate-limiter pour protéger contre les abus (express-rate-limit)
Structure en couches (Repository, Controller) pour une meilleure maintenabilité