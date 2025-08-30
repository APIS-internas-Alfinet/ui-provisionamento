"use client";

import { useState } from "react";
import axios from "axios";

export default function ShopifyAuth() {
  const [shopUrl, setShopUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);

    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001';
      
      const response = await axios.get(`${backendUrl}/api/shopify/auth`, {
        params: { shop: shopUrl }
      });

      if (response.data.success) {
        // Redirecionar para autorização Shopify
        window.location.href = response.data.authUrl;
      }

    } catch (error: any) {
      console.error('Erro na autorização:', error);
      setResult({
        success: false,
        error: error.response?.data?.error || error.message
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              🛒 Autorizar Shopify
            </h1>
            <p className="text-gray-600">
              Conecte sua loja Shopify para começar a criar temas
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <form onSubmit={handleAuth} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URL da sua loja Shopify
                </label>
                <input
                  type="text"
                  value={shopUrl}
                  onChange={(e) => setShopUrl(e.target.value)}
                  placeholder="minhaloja.myshopify.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Digite apenas o nome da loja (sem https://)
                </p>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Conectando...
                  </div>
                ) : (
                  "🔗 Conectar com Shopify"
                )}
              </button>
            </form>

            {result && (
              <div className={`mt-4 p-4 rounded-lg ${result.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                {result.success ? (
                  <div className="text-green-800">
                    ✅ {result.message}
                  </div>
                ) : (
                  <div className="text-red-800">
                    ❌ {result.error}
                  </div>
                )}
              </div>
            )}

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-medium text-blue-800 mb-2">ℹ️ Como Funciona</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Você será redirecionado para o Shopify</li>
                <li>• Autorize o acesso aos temas da sua loja</li>
                <li>• Retorne aqui para começar a criar temas</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
