#!/bin/bash

# Script de test du chatbot SmartHelp
echo "=== Test du Chatbot SmartHelp ==="
echo ""

# Authentification
echo "🔐 Authentification..."
CLIENT_TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "newuser123", "password": "password123"}' | \
  grep -o '"token":"[^"]*"' | cut -d'"' -f4)

if [ -z "$CLIENT_TOKEN" ]; then
    echo "❌ Échec de l'authentification"
    exit 1
fi

echo "✅ Authentification réussie"
echo ""

# Fonction pour tester un message
test_message() {
    local message="$1"
    local session_id="$2"
    echo "💬 Test: '$message'"
    response=$(curl -s -X POST http://localhost:8080/api/chat/message \
      -H "Content-Type: application/json" \
      -H "Authorization: Bearer $CLIENT_TOKEN" \
      -d "{\"message\": \"$message\", \"sessionId\": \"$session_id\"}")
    
    echo "🤖 Réponse: $(echo $response | grep -o '"response":"[^"]*"' | cut -d'"' -f4)"
    echo ""
}

# Tests de salutation
echo "=== Tests de Salutation ==="
test_message "Bonjour" "test-salutation-1"
test_message "Hello" "test-salutation-2"
test_message "Merci" "test-salutation-3"

# Tests mot de passe
echo "=== Tests Mot de Passe ==="
test_message "J'ai oublié mon mot de passe" "test-password-1"
test_message "Je veux changer mon mot de passe" "test-password-2"

# Tests commandes
echo "=== Tests Commandes ==="
test_message "Je veux suivre ma commande" "test-order-1"
test_message "Où est ma commande" "test-order-2"

# Tests facturation
echo "=== Tests Facturation ==="
test_message "Je veux ma facture" "test-invoice-1"
test_message "Comment obtenir une facture" "test-invoice-2"

# Tests remboursement
echo "=== Tests Remboursement ==="
test_message "Je veux un remboursement" "test-refund-1"
test_message "Comment demander un refund" "test-refund-2"

# Tests aide
echo "=== Tests Aide ==="
test_message "J'ai besoin d'aide" "test-help-1"
test_message "Support client" "test-help-2"

# Tests problèmes techniques
echo "=== Tests Problèmes Techniques ==="
test_message "J'ai un problème technique" "test-tech-1"
test_message "Bug dans l'application" "test-tech-2"

# Tests produits
echo "=== Tests Produits ==="
test_message "Quels produits avez-vous" "test-product-1"
test_message "Tarifs de vos services" "test-product-2"

echo "=== Tests Terminés ==="
echo "✅ Tous les tests ont été effectués!"
