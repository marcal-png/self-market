#!/usr/bin/env python
"""Django's command-line utility for administrative tasks."""
import os
import sys
from dotenv import load_dotenv # Importação para carregar o .env


def main():
    """Run administrative tasks."""
    
    # ----------------------------------------------------
    # CORREÇÃO DA INDENTAÇÃO E INCLUSÃO DO .env
    # ----------------------------------------------------
    # Carrega o .env (mesma pasta do backend)
    # Coloquei o load_dotenv dentro da função main()
    load_dotenv()

    # Testa se a chave foi carregada (apenas para debug)
    key = os.getenv("GEMINI_API_KEY")
    if key:
        print("✅ GEMINI_API_KEY carregada com sucesso!")
        # Não imprima o valor real em um ambiente de produção!
        # print("Valor:", key) 
    else:
        print("❌ Aviso: GEMINI_API_KEY não encontrada no .env para o ambiente de debug do manage.py")
    # ----------------------------------------------------


    # Define as configurações do projeto Django
    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

    try:
        # A importação e o except devem estar neste nível de indentação
        from django.core.management import execute_from_command_line
    except ImportError as exc:
        raise ImportError(
            "Não foi possível importar o Django. "
            "Verifique se ele está instalado e se o ambiente virtual está ativo."
        ) from exc

    # Executa o comando Django (runserver, migrate, etc.)
    execute_from_command_line(sys.argv)


if __name__ == "__main__":
    main()