#!/bin/bash

echo "🧪 Testing Static Files on Vercel..."
echo ""

BASE_URL="https://hair-style-ruby.vercel.app"

echo "Testing main page..."
curl -s -o /dev/null -w "Main Page: %{http_code}\n" $BASE_URL

echo "Testing background image..."
curl -s -o /dev/null -w "saloon.jpg: %{http_code}\n" $BASE_URL/saloon.jpg

echo "Testing favicon..."
curl -s -o /dev/null -w "gentlemen.png: %{http_code}\n" $BASE_URL/gentlemen.png

echo "Testing cursor..."
curl -s -o /dev/null -w "scissor.png: %{http_code}\n" $BASE_URL/scissor.png

echo ""
echo "✅ All should return 200 for success"
