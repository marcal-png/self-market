# config/settings.py

from pathlib import Path
from decouple import config  # <-- ADIÇÃO 1: Importa para ler o .env

# Build paths inside the project like this: BASE_DIR / 'subdir'.
BASE_DIR = Path(__file__).resolve().parent.parent


# Quick-start development settings - unsuitable for production
# SECURITY WARNING: keep the secret key used in production secret!
SECRET_KEY = 'django-insecure-(6-kdvi5htxl(q&2%%32k5q8y9!jkmv&zp=bw&_j@0o!+(bo9z'

# SECURITY WARNING: don't run with debug turned on in production!
DEBUG = True

ALLOWED_HOSTS = []


# Application definition

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',

    # ADIÇÃO 2: NOVOS APPS NECESSÁRIOS
    'corsheaders',            # Para permitir comunicação com o Front-end
    'rest_framework',         # Para criar a API REST
    'product_assistant',      # Nosso app do vendedor digital
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',  # <-- ADIÇÃO 3: DEVE ESTAR NO TOPO
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'config.urls'

# ... (O restante das configurações de TEMPLATES, WSGI, DATABASES, etc., continua igual) ...

# =========================================================
# NOVAS CONFIGURAÇÕES (No final do arquivo)
# =========================================================

# 1. CONFIGURAÇÃO CORS (Comunicação Front-end <-> Back-end)
# Permite que o Front-end (totem) se comunique com o Back-end

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [], # Deixe esta chave como está
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'config.wsgi.application'

CORS_ALLOWED_ORIGINS = [
    "http://127.0.0.1:5500", 
    "http://localhost:5500", 
    "null", # Necessário se você abrir o HTML diretamente no navegador
]

CORS_ALLOW_CREDENTIALS = True


# 2. CONFIGURAÇÃO SECRETA (Chave do Gemini)
# Lê a chave da API do arquivo .env
GEMINI_API_KEY = config('GEMINI_API_KEY')

STATIC_URL = 'static/'