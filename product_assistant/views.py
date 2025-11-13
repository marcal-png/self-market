# product_assistant/views.py

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework import status

# --- SOLUÇÃO FINAL: Usar a Classe Client (Método mais robusto) ---
try:
    # Tenta a importação correta da Client (para o SDK atualizado)
    from google.genai.client import Client
except ImportError:
    # Contorno forçado para o seu ambiente Python 3.13
    import google.genai as Client
    
from django.conf import settings 

# ----------------------------------------------------------------------

class ProductAssistantView(APIView):
    permission_classes = [AllowAny] 
    
    def post(self, request, format=None):
        product_name = request.data.get('product_name')
        
        if not product_name:
            return Response(
                {"error": "O nome do produto é obrigatório."},
                status=status.HTTP_400_BAD_REQUEST
            )

        api_key = settings.GEMINI_API_KEY
        if not api_key:
            print("ERRO CRÍTICO: GEMINI_API_KEY não carregada.")
            return Response(
                {"error": "Chave da API não configurada no servidor."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

        try:
            # 1. Cria o Cliente (Autentica usando a chave)
            # A classe Client gerencia a autenticação e acesso ao modelo.
            client = Client(api_key=api_key)
            
            # 2. Definir o Prompt 
            prompt = (
                f"Você é um vendedor digital prestativo e persuasivo de uma loja de autoatendimento. "
                f"Descreva o produto '{product_name}' para um cliente com uma linguagem clara e envolvente. "
                f"Foque nos benefícios e nas características principais. Use no máximo 60 palavras."
            )
            
            # 3. Chamar a API usando o cliente e o modelo
            # A chamada é feita via client.models.generate_content
            response = client.models.generate_content(
                model='gemini-2.5-flash',
                contents=prompt
            )
            
            # 4. Retornar a descrição gerada para o Front-end
            return Response(
                {"description": response.text},
                status=status.HTTP_200_OK
            )

        except Exception as e:
            print(f"Erro ao chamar a API do Gemini: {e}")
            return Response(
                {"error": "Desculpe, o Vendedor Digital está indisponível. Tente novamente."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )