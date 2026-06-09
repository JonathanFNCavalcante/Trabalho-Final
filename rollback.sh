#!/bin/bash
echo "Iniciando Rollback..."
docker compose down
docker compose up -d --build
echo "Rollback concluido!"
