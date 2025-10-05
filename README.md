# SmartHelp - Application SaaS de Support Client avec Chatbot IA

## 📋 Description

SmartHelp est une application web SaaS complète de support client intégrant un chatbot IA intelligent. Elle permet aux entreprises de gérer efficacement leurs tickets de support tout en automatisant les réponses aux questions fréquentes grâce à l'intelligence artificielle.

## 🚀 Fonctionnalités

### ✅ Backend (Spring Boot) - TERMINÉ
- **Authentification JWT** : Système sécurisé avec rôles (Client/Agent/Admin)
- **Gestion des tickets** : CRUD complet avec statuts et assignation automatique
- **Chatbot IA** : Intégration OpenAI/Gemini avec escalade automatique vers tickets
- **Upload de fichiers** : Support des pièces jointes pour les tickets
- **Notifications email** : Alertes automatiques pour création/résolution de tickets
- **Dashboard admin** : Statistiques complètes et gestion des utilisateurs
- **API REST** : Documentation Swagger complète

### ✅ Frontend (Angular) - EN COURS
- **Interface moderne** : Design responsive et attractif avec CSS personnalisé
- **Authentification** : Page de connexion fonctionnelle avec simulation
- **Dashboard client** : Interface complète avec statistiques
- **Chat widget** : Widget chatbot intégré et fonctionnel
- **Routing** : Navigation entre les différentes interfaces

### Infrastructure
- **PostgreSQL** : Base de données robuste
- **Docker Compose** : Déploiement containerisé complet
- **Architecture microservices** : Backend et frontend séparés

## 🛠️ Stack Technique

- **Backend** : Spring Boot 3.5.6, Java 17, Spring Security, JWT
- **Frontend** : Angular 18, CSS personnalisé, Standalone Components
- **Base de données** : PostgreSQL 15
- **IA** : OpenAI GPT-3.5-turbo / Google Gemini
- **Containerisation** : Docker & Docker Compose
- **Documentation** : Swagger/OpenAPI 3

## 📦 Installation et Déploiement

### Prérequis
- Docker et Docker Compose
- Java 17+ (pour développement local)
- Node.js 18+ (pour développement local)
- Clés API OpenAI ou Gemini (optionnel)

### Déploiement avec Docker Compose

1. **Cloner le projet**
```bash
git clone <repository-url>
cd SmartHelpProject
```

2. **Configurer les variables d'environnement**
```bash
# Créer un fichier .env à la racine
cp .env.example .env

# Éditer le fichier .env avec vos clés API
OPENAI_API_KEY=your_openai_api_key
GEMINI_API_KEY=your_gemini_api_key
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_app_password
```

3. **Lancer l'application**
```bash
docker-compose up -d
```

4. **Accéder aux services**
- **Frontend** : http://localhost:4200
- **Backend API** : http://localhost:8080/api
- **Documentation Swagger** : http://localhost:8080/api/swagger-ui.html
- **Base de données** : localhost:5432

### Développement Local

#### Backend
```bash
cd backend/SmartHelp
./mvnw spring-boot:run
```

#### Frontend
```bash
cd frontend/smarthelp
npm install
ng serve
```

## 🎯 Test de l'Application

### Comptes de test
- **Admin** : username contenant "admin" (ex: admin@test.com)
- **Agent** : username contenant "agent" (ex: agent@test.com)  
- **Client** : tout autre username (ex: client@test.com)

### Fonctionnalités testables
1. **Connexion** : Page de login avec simulation d'authentification
2. **Dashboard** : Interface client avec statistiques et actions
3. **Chat Widget** : Widget de chat avec réponses automatiques
4. **Navigation** : Redirection basée sur les rôles

## 📚 Documentation API

### Endpoints principaux

#### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion

#### Tickets
- `GET /api/tickets/my` - Mes tickets
- `POST /api/tickets` - Créer un ticket
- `PUT /api/tickets/{id}` - Modifier un ticket

#### Chat IA
- `POST /api/chat/message` - Envoyer un message
- `GET /api/chat/history/{sessionId}` - Historique

#### Administration
- `GET /api/admin/users` - Liste des utilisateurs
- `GET /api/admin/dashboard/stats` - Statistiques

### Rôles et permissions

- **CLIENT** : Créer et consulter ses tickets, utiliser le chat
- **AGENT** : Gérer les tickets assignés, accès aux outils agent
- **ADMIN** : Accès complet, gestion utilisateurs, statistiques

## 🏗️ Architecture

### Backend (Spring Boot)
```
backend/SmartHelp/
├── src/main/java/com/smarthelp/
│   ├── SmartHelpApplication.java
│   ├── config/                    # Configuration Spring
│   ├── controller/                # Contrôleurs REST
│   ├── service/                   # Services métier
│   ├── repository/                # Repositories JPA
│   ├── model/                     # Entités JPA
│   ├── dto/                       # DTOs organisés par domaine
│   ├── security/                  # Sécurité JWT
│   └── exception/                 # Gestion d'erreurs
├── src/main/resources/
│   ├── application.yml
│   └── application-docker.yml
└── Dockerfile
```

### Frontend (Angular)
```
frontend/smarthelp/
├── src/app/
│   ├── components/
│   │   ├── auth/                  # Authentification
│   │   ├── client/                # Interface client
│   │   └── shared/                # Composants partagés
│   ├── models/                    # Modèles TypeScript
│   ├── services/                  # Services Angular
│   ├── guards/                    # Guards de route
│   └── interceptors/              # Intercepteurs HTTP
├── src/styles.css                 # Styles globaux
└── Dockerfile
```

## 🔧 Configuration

### Variables d'environnement

| Variable | Description | Défaut |
|----------|-------------|---------|
| `OPENAI_API_KEY` | Clé API OpenAI | - |
| `GEMINI_API_KEY` | Clé API Google Gemini | - |
| `JWT_SECRET` | Secret pour JWT | auto-généré |
| `MAIL_USERNAME` | Email SMTP | - |
| `MAIL_PASSWORD` | Mot de passe SMTP | - |

## 🔒 Sécurité

- **Authentification JWT** avec expiration
- **Chiffrement des mots de passe** avec BCrypt
- **Autorisation basée sur les rôles** (RBAC)
- **Validation des données** côté backend
- **Protection CORS** configurée
- **Gestion sécurisée des fichiers** uploadés

## 🚀 Déploiement en Production

### Recommandations
- Utiliser des secrets externes pour les clés API
- Configurer un reverse proxy (Nginx)
- Mettre en place la sauvegarde de la base de données
- Activer HTTPS avec certificats SSL
- Configurer la surveillance et les alertes

## 📝 Statut du Projet

### ✅ Terminé
- Backend Spring Boot complet avec toutes les fonctionnalités
- Configuration Docker Compose
- API REST sécurisée avec JWT
- Chatbot IA intégré
- Frontend Angular de base avec authentification et dashboard

### 🔄 En cours / À améliorer
- Interfaces Agent et Admin complètes
- Intégration complète avec l'API backend
- Tests unitaires et d'intégration
- Gestion d'erreurs avancée côté frontend

---
