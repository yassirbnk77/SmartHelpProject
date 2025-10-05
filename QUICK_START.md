# 🚀 Guide de Démarrage Rapide - SmartHelp

## ⚡ Lancement en 5 minutes

### 1. Prérequis
- Docker et Docker Compose installés
- Git installé

### 2. Installation
```bash
# Cloner le projet
git clone <repository-url>
cd SmartHelpProject

# Lancer avec Docker Compose
docker-compose up -d
```

### 3. Accès aux services
- **Frontend** : http://localhost:4200
- **Backend API** : http://localhost:8080/api
- **Swagger** : http://localhost:8080/api/swagger-ui.html

### 4. Test de l'application

#### Connexion
1. Aller sur http://localhost:4200
2. Utiliser un des comptes de test :
   - **Admin** : `admin` / `password`
   - **Agent** : `agent` / `password`
   - **Client** : `client` / `password`

#### Fonctionnalités testables
- ✅ **Authentification** : Page de login fonctionnelle
- ✅ **Dashboard** : Interface client avec statistiques
- ✅ **Chat Widget** : Cliquer sur l'icône chat en bas à droite
- ✅ **Navigation** : Redirection automatique selon le rôle

## 🎯 Fonctionnalités Principales

### Backend (100% Terminé)
- ✅ API REST complète avec Spring Boot
- ✅ Authentification JWT sécurisée
- ✅ Gestion des tickets CRUD
- ✅ Chatbot IA (OpenAI/Gemini)
- ✅ Upload de fichiers
- ✅ Notifications email
- ✅ Dashboard admin avec statistiques
- ✅ Documentation Swagger

### Frontend (Fonctionnel)
- ✅ Interface de connexion moderne
- ✅ Dashboard client interactif
- ✅ Widget de chat intégré
- ✅ Design responsive
- ✅ Navigation par rôles

## 🔧 Configuration Avancée

### Variables d'environnement (optionnel)
Créer un fichier `.env` :
```env
OPENAI_API_KEY=your_openai_key
GEMINI_API_KEY=your_gemini_key
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_app_password
```

### Développement local
```bash
# Backend
cd backend/SmartHelp
./mvnw spring-boot:run

# Frontend
cd frontend/smarthelp
npm install
ng serve
```

## 📊 Architecture

```
SmartHelpProject/
├── backend/SmartHelp/          # Spring Boot API
├── frontend/smarthelp/         # Angular App
├── docker-compose.yml          # Orchestration
└── README.md                   # Documentation complète
```

## 🎨 Captures d'écran

### Page de Connexion
- Design moderne avec gradient
- Validation des formulaires
- Simulation d'authentification

### Dashboard Client
- Statistiques des tickets
- Actions rapides
- Liste des tickets récents

### Widget Chat
- Interface conversationnelle
- Réponses automatiques intelligentes
- Animation de frappe

## 🚀 Prêt pour la Production

Le projet est structuré pour être déployé facilement :
- **Docker** : Containerisation complète
- **Nginx** : Reverse proxy configuré
- **PostgreSQL** : Base de données robuste
- **Sécurité** : JWT + CORS + Validation

## 📞 Support

- **Documentation complète** : Voir `README.md`
- **API Documentation** : http://localhost:8080/api/swagger-ui.html
- **Issues** : Créer une issue sur GitHub

---

**SmartHelp** - Votre solution de support client avec IA ! 🎯
