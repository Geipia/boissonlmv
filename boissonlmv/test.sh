#!/bin/bash

# Test script pour Boisson LMV
# Utilisation: bash test.sh

echo "🧪 Test de Boisson LMV"
echo "======================="
echo ""

# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Variables
API_URL="${API_URL:-http://localhost:8787}"
SUCCESS=0
FAIL=0

# Fonction de test
test_endpoint() {
  local method=$1
  local endpoint=$2
  local data=$3
  local expected_code=$4
  
  echo -n "Testing $method $endpoint... "
  
  if [ "$method" = "POST" ]; then
    response=$(curl -s -w "\n%{http_code}" -X $method "$API_URL$endpoint" \
      -H "Content-Type: application/json" \
      -d "$data")
  else
    response=$(curl -s -w "\n%{http_code}" -X $method "$API_URL$endpoint")
  fi
  
  http_code=$(echo "$response" | tail -n1)
  body=$(echo "$response" | head -n-1)
  
  if [ "$http_code" -eq "$expected_code" ] 2>/dev/null; then
    echo -e "${GREEN}✓ HTTP $http_code${NC}"
    ((SUCCESS++))
  else
    echo -e "${RED}✗ Expected $expected_code, got $http_code${NC}"
    ((FAIL++))
  fi
}

echo -e "${BLUE}1. Tests des endpoints API${NC}"
echo ""

# Test GET /
test_endpoint "GET" "/" "" 200

# Test GET /admin
test_endpoint "GET" "/admin" "" 200

# Test GET /api/drinks
test_endpoint "GET" "/api/drinks" "" 200

# Test POST /api/orders (valide)
order_valid='{
  "drinks": {"coca": "Coca-Cola"},
  "contact": "06 12 34 56 78",
  "contactType": "phone"
}'
test_endpoint "POST" "/api/orders" "$order_valid" 200

# Test POST /api/orders (données manquantes)
order_invalid='{
  "contact": "06 12 34 56 78"
}'
test_endpoint "POST" "/api/orders" "$order_invalid" 400

# Test GET /api/admin/orders
test_endpoint "GET" "/api/admin/orders" "" 200

# Test 404
test_endpoint "GET" "/not-found" "" 404

echo ""
echo -e "${BLUE}2. Tests de validation${NC}"
echo ""

# Vérifier que les boissons sont retournées
echo -n "Checking for drinks data... "
response=$(curl -s "$API_URL/api/drinks")
if echo "$response" | grep -q "Coca"; then
  echo -e "${GREEN}✓ Drinks data found${NC}"
  ((SUCCESS++))
else
  echo -e "${RED}✗ Drinks data not found${NC}"
  ((FAIL++))
fi

# Vérifier le statut horaire
echo -n "Checking ordering time status... "
response=$(curl -s "$API_URL/api/drinks")
if echo "$response" | grep -q "isOrderingTimeValid"; then
  echo -e "${GREEN}✓ Time status found${NC}"
  ((SUCCESS++))
else
  echo -e "${RED}✗ Time status not found${NC}"
  ((FAIL++))
fi

echo ""
echo -e "${BLUE}3. Tests de réponse JSON${NC}"
echo ""

# Vérifier que les réponses sont du JSON valide
echo -n "Validating JSON responses... "
response=$(curl -s "$API_URL/api/drinks" | jq . 2>/dev/null)
if [ $? -eq 0 ]; then
  echo -e "${GREEN}✓ Valid JSON${NC}"
  ((SUCCESS++))
else
  echo -e "${RED}✗ Invalid JSON${NC}"
  ((FAIL++))
fi

echo ""
echo "=============================="
echo -e "Results: ${GREEN}$SUCCESS passed${NC}, ${RED}$FAIL failed${NC}"
echo ""

if [ $FAIL -eq 0 ]; then
  echo -e "${GREEN}✓ All tests passed!${NC}"
  exit 0
else
  echo -e "${RED}✗ Some tests failed${NC}"
  exit 1
fi
