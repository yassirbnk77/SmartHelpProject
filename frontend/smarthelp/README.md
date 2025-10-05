# SmartHelp Frontend - Plateforme de Support Client avec Chatbot IA

## Description

Frontend Angular moderne pour une plateforme de support client complète avec chatbot IA intégré. L'application offre des interfaces distinctes pour les clients, agents et administrateurs.

## Fonctionnalités

### 🔐 Authentification

- Connexion et inscription des utilisateurs
- Gestion des rôles (Client, Agent, Admin)
- Protection des routes par rôles
- JWT token management

### 👤 Interface Client

- **Tableau de bord** : Vue d'ensemble des tickets et statistiques
- **Création de tickets** : Formulaire intuitif avec sélection de priorité
- **Liste des tickets** : Affichage et suivi des tickets personnels
- **Chat IA** : Assistant virtuel en temps réel
- **Upload de fichiers** : Support des pièces jointes

### 🤖 Chatbot IA

- Interface de chat moderne et responsive
- Messages en temps réel
- Historique des conversations
- Widget flottant minimisable
- Intégration WebSocket

### 👨‍💼 Interface Agent

- Tableau de bord agent
- Gestion des tickets assignés
- Réponses et clôture des tickets
- Interface de travail optimisée

### 👑 Interface Admin

- Dashboard avec statistiques complètes
- Gestion des utilisateurs
- Supervision des tickets
- Outils d'administration

## Technologies Utilisées

- **Angular 20** - Framework principal
- **Angular Material** - Composants UI
- **TypeScript** - Langage de développement
- **RxJS** - Programmation réactive
- **Socket.io** - Communication temps réel
- **CSS3** - Styles modernes et responsive

## Structure du Projet

```
src/app/
├── core/                    # Services et configuration
│   ├── guards/             # Guards d'authentification
│   ├── interceptors/       # Intercepteurs HTTP
│   └── services/           # Services métier
├── shared/                 # Composants partagés
│   ├── components/         # Composants réutilisables
│   ├── models/            # Interfaces TypeScript
│   └── enums/             # Énumérations
├── features/              # Modules fonctionnels
│   ├── auth/              # Authentification
│   ├── client/            # Interface client
│   ├── agent/             # Interface agent
│   ├── admin/             # Interface admin
│   └── chat/              # Chat et chatbot
└── layouts/               # Layouts de l'application
```

## Installation et Démarrage

### Prérequis

- Node.js 18+
- npm ou yarn
- Backend SmartHelp en cours d'exécution

### Installation

```bash
# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm start

# L'application sera accessible sur http://localhost:4200
```

### Configuration

1. Assurez-vous que le backend est démarré sur `http://localhost:8080`
2. Vérifiez la configuration des URLs dans les services
3. Configurez les variables d'environnement si nécessaire

## Utilisation

### Connexion

1. Accédez à `http://localhost:4200`
2. Cliquez sur "Créer un compte" pour vous inscrire
3. Ou utilisez les identifiants de test

### Rôles et Accès

- **Client** : Accès à `/client` - Création et suivi des tickets
- **Agent** : Accès à `/agent` - Gestion des tickets assignés
- **Admin** : Accès à `/admin` - Administration complète

### Chatbot IA

- Widget flottant en bas à droite
- Cliquez pour ouvrir/fermer
- Tapez votre message et appuyez sur Entrée
- L'historique est sauvegardé automatiquement

## Fonctionnalités Techniques

### Services Angular

- `AuthService` - Gestion de l'authentification
- `TicketService` - Gestion des tickets
- `ChatService` - Communication avec l'IA
- `AdminService` - Fonctions d'administration
- `FileService` - Upload de fichiers

### Guards et Intercepteurs

- `authGuard` - Protection des routes
- `roleGuard` - Vérification des rôles
- `authInterceptor` - Ajout automatique du token JWT

### Modèles TypeScript

- Interfaces correspondant aux DTOs backend
- Enums pour les statuts et priorités
- Types stricts pour la sécurité

## Design et UX

### Caractéristiques

- **Design moderne** : Interface claire et professionnelle
- **Responsive** : Adaptation mobile et desktop
- **Couleurs harmonieuses** : Palette cohérente
- **Animations fluides** : Transitions et micro-interactions
- **Accessibilité** : Support des standards WCAG

### Composants Material

- Cards, Buttons, Forms
- Chips, Icons, Progress indicators
- Snackbars pour les notifications
- Grid system responsive

## Développement

### Commandes utiles

```bash
# Générer un composant
ng generate component features/nom-composant

# Lancer les tests
npm test

# Build de production
npm run build

# Analyse du bundle
npm run build --stats-json
```

### Structure des composants

Chaque composant suit la structure :

- `.ts` - Logique du composant
- `.html` - Template
- `.css` - Styles
- Imports Angular Material
- Services injectés
- Gestion d'état réactive

## Intégration Backend

L'application est conçue pour s'intégrer avec le backend Spring Boot :

- Endpoints REST configurés
- Authentification JWT
- Gestion des erreurs
- Upload de fichiers
- WebSocket pour le chat

## Prochaines Étapes

1. **Tests unitaires** - Couverture complète
2. **Tests e2e** - Scénarios utilisateur
3. **PWA** - Installation mobile
4. **Notifications push** - Alertes temps réel
5. **Thèmes** - Mode sombre/clair
6. **Internationalisation** - Multi-langues

## Support

Pour toute question ou problème :

1. Vérifiez la console du navigateur
2. Consultez les logs du backend
3. Vérifiez la configuration réseau
4. Contactez l'équipe de développement

---

**SmartHelp Frontend** - Développé avec ❤️ en Angular
