# SmartHelp Frontend - Guide de Démarrage Rapide

## 🚀 Démarrage en 5 minutes

### Prérequis

- Node.js 18+ installé
- Backend SmartHelp en cours d'exécution sur `http://localhost:8080`

### Installation et Lancement

```bash
# 1. Aller dans le dossier frontend
cd frontend/smarthelp

# 2. Installer les dépendances
npm install

# 3. Démarrer l'application
npm start

# L'application sera accessible sur http://localhost:4200
```

### 🎯 Première Utilisation

1. **Accéder à l'application** : Ouvrez `http://localhost:4200`
2. **Créer un compte** : Cliquez sur "Créer un compte"
3. **Se connecter** : Utilisez vos identifiants
4. **Explorer l'interface** : Naviguez selon votre rôle

### 👥 Rôles et Accès

#### Client (`/client`)

- **Tableau de bord** : Vue d'ensemble des tickets
- **Créer un ticket** : Formulaire de création
- **Mes tickets** : Liste et suivi des tickets
- **Chat IA** : Assistant virtuel (widget flottant)

#### Agent (`/agent`)

- **Tableau de bord** : Tickets assignés
- **Gestion des tickets** : Réponses et clôture

#### Admin (`/admin`)

- **Dashboard** : Statistiques complètes
- **Gestion utilisateurs** : CRUD des utilisateurs
- **Supervision tickets** : Vue globale

### 🤖 Chatbot IA

Le chatbot est disponible via un widget flottant en bas à droite :

- Cliquez pour ouvrir/fermer
- Tapez votre message et appuyez sur Entrée
- L'historique est sauvegardé automatiquement

### 🎨 Fonctionnalités Principales

#### Interface Client

- ✅ Création de tickets avec priorité
- ✅ Suivi en temps réel
- ✅ Chat avec l'IA
- ✅ Interface responsive
- ✅ Notifications

#### Design Moderne

- ✅ Angular Material Design
- ✅ Couleurs harmonieuses
- ✅ Animations fluides
- ✅ Mobile-friendly

### 🔧 Configuration

#### Variables d'environnement

```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: "http://localhost:8080/api",
  wsUrl: "ws://localhost:8080/ws",
};
```

#### Services configurés

- `AuthService` - Authentification JWT
- `TicketService` - Gestion des tickets
- `ChatService` - Communication IA
- `FileService` - Upload de fichiers

### 🐛 Dépannage

#### Problèmes courants

1. **Erreur de connexion au backend**

   - Vérifiez que le backend est démarré
   - Vérifiez l'URL dans `environment.ts`

2. **Erreur de compilation**

   ```bash
   npm run build
   ```

3. **Problème de dépendances**

   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **Port déjà utilisé**
   ```bash
   ng serve --port 4201
   ```

### 📱 Test Mobile

L'application est responsive et fonctionne sur mobile :

- Ouvrez les outils de développement (F12)
- Activez le mode responsive
- Testez sur différentes tailles d'écran

### 🔐 Authentification

#### Comptes de test (si configurés dans le backend)

- **Client** : `client@test.com` / `password123`
- **Agent** : `agent@test.com` / `password123`
- **Admin** : `admin@test.com` / `password123`

### 📊 Structure du Projet

```
src/app/
├── core/           # Services et configuration
├── shared/         # Composants partagés
├── features/       # Modules fonctionnels
│   ├── auth/       # Authentification
│   ├── client/     # Interface client
│   ├── agent/      # Interface agent
│   └── admin/      # Interface admin
└── layouts/        # Layouts
```

### 🚀 Commandes Utiles

```bash
# Développement
npm start

# Build production
npm run build

# Tests
npm test

# Linting
npm run lint

# Générer un composant
ng generate component features/nom-composant
```

### 📝 Prochaines Étapes

1. **Personnalisation** : Modifiez les couleurs et styles
2. **Fonctionnalités** : Ajoutez de nouvelles features
3. **Tests** : Implémentez les tests unitaires
4. **Déploiement** : Configurez pour la production

### 🆘 Support

En cas de problème :

1. Vérifiez la console du navigateur
2. Consultez les logs du backend
3. Vérifiez la configuration réseau
4. Contactez l'équipe de développement

---

**SmartHelp Frontend** - Prêt à l'emploi ! 🎉
