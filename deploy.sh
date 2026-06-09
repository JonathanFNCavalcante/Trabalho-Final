#!/bin/bash
echo "Iniciando Deploy Automatizado..."
docker compose pull
docker compose up -d
echo "Deploy finalizado!"
