"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";

interface FormData {
  storeName: string;
  storeUrl: string;
  brand: {
    primary: string;
    secondary: string;
    accent: string;
  };
  segment: string;
  style: string;
}

const segments = [
  "Cosméticos",
  "Moda Feminina",
  "Moda Masculina",
  "Casa e Decoração",
  "Eletrônicos",
  "Esportes",
  "Alimentação",
  "Infantil",
];

const styles = ["Clean", "Bold", "Elegant", "Modern", "Vintage", "Minimalist"];

export default function Home() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<any>(null);

  const watchedColors = watch([
    "brand.primary",
    "brand.secondary",
    "brand.accent",
  ]);

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setResult(null);

    try {
      const backendUrl =
        process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";

      // Ajustar dados para o formato esperado pelo backend
      const payload = {
        storeName: data.storeName,
        storeUrl: data.storeUrl,
        brand: {
          primary: data.brand.primary,
          secondary: data.brand.secondary,
          accent: data.brand.accent,
        },
        segment: data.segment,
        style: data.style,
      };

      console.log("Enviando payload:", payload);

      const response = await axios.post(
        `${backendUrl}/api/provision`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            "X-API-Key": process.env.NEXT_PUBLIC_API_KEY || "dev-api-key-1",
          },
        }
      );

      setResult(response.data);
    } catch (error: any) {
      console.error("Erro no provisionamento:", error);
      setResult({
        success: false,
        error:
          error.response?.data?.error || error.message || "Erro desconhecido",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🚀 Theme Provisioning System
          </h1>
          <p className="text-lg text-gray-600">
            Gere temas Shopify personalizados automaticamente
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Formulário */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">
              Configuração da Loja
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Informações da Loja */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome da Loja
                </label>
                <input
                  {...register("storeName", { required: "Nome é obrigatório" })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Minha Loja Incrível"
                />
                {errors.storeName && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.storeName.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URL da Loja Shopify
                </label>
                <input
                  {...register("storeUrl", {
                    required: "URL é obrigatória",
                    pattern: {
                      value: /^[a-zA-Z0-9-]+\.myshopify\.com$/,
                      message: "Formato: loja.myshopify.com",
                    },
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="minhaloja.myshopify.com"
                />
                {errors.storeUrl && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.storeUrl.message}
                  </p>
                )}
              </div>

              {/* Cores da Marca */}
              <div>
                <h3 className="text-lg font-medium text-gray-800 mb-3">
                  Cores da Marca
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cor Primária
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        {...register("brand.primary", {
                          required: "Cor primária é obrigatória",
                        })}
                        type="color"
                        className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                        defaultValue="#3B82F6"
                      />
                      <input
                        {...register("brand.primary")}
                        type="text"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="#3B82F6"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cor Secundária
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        {...register("brand.secondary", {
                          required: "Cor secundária é obrigatória",
                        })}
                        type="color"
                        className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                        defaultValue="#F59E0B"
                      />
                      <input
                        {...register("brand.secondary")}
                        type="text"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="#F59E0B"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cor de Destaque
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        {...register("brand.accent", {
                          required: "Cor de destaque é obrigatória",
                        })}
                        type="color"
                        className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                        defaultValue="#10B981"
                      />
                      <input
                        {...register("brand.accent")}
                        type="text"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="#10B981"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Segmento */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Segmento de Mercado
                </label>
                <select
                  {...register("segment", {
                    required: "Segmento é obrigatório",
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Selecione um segmento</option>
                  {segments.map((segment) => (
                    <option key={segment} value={segment}>
                      {segment}
                    </option>
                  ))}
                </select>
                {errors.segment && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.segment.message}
                  </p>
                )}
              </div>

              {/* Estilo */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Estilo de Design
                </label>
                <select
                  {...register("style", { required: "Estilo é obrigatório" })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Selecione um estilo</option>
                  {styles.map((style) => (
                    <option key={style} value={style}>
                      {style}
                    </option>
                  ))}
                </select>
                {errors.style && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.style.message}
                  </p>
                )}
              </div>

              {/* Botão Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Provisionando...
                  </div>
                ) : (
                  "🚀 Provisionar Tema"
                )}
              </button>
            </form>
          </div>

          {/* Preview e Resultado */}
          <div className="space-y-6">
            {/* Preview de Cores */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">
                Preview da Paleta
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div
                    className="w-full h-16 rounded-lg border-2 border-gray-200 mb-2"
                    style={{ backgroundColor: watchedColors[0] || "#3B82F6" }}
                  ></div>
                  <p className="text-sm text-gray-600">Primária</p>
                  <p className="text-xs font-mono">
                    {watchedColors[0] || "#3B82F6"}
                  </p>
                </div>
                <div className="text-center">
                  <div
                    className="w-full h-16 rounded-lg border-2 border-gray-200 mb-2"
                    style={{ backgroundColor: watchedColors[1] || "#F59E0B" }}
                  ></div>
                  <p className="text-sm text-gray-600">Secundária</p>
                  <p className="text-xs font-mono">
                    {watchedColors[1] || "#F59E0B"}
                  </p>
                </div>
                <div className="text-center">
                  <div
                    className="w-full h-16 rounded-lg border-2 border-gray-200 mb-2"
                    style={{ backgroundColor: watchedColors[2] || "#10B981" }}
                  ></div>
                  <p className="text-sm text-gray-600">Destaque</p>
                  <p className="text-xs font-mono">
                    {watchedColors[2] || "#10B981"}
                  </p>
                </div>
              </div>
            </div>

            {/* Resultado */}
            {result && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">
                  Resultado
                </h3>
                {result.success ? (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center">
                      <div className="text-green-600 mr-3">✅</div>
                      <div>
                        <h4 className="font-medium text-green-800">
                          Provisionamento Iniciado!
                        </h4>
                        <p className="text-green-700 text-sm mt-1">
                          Audit ID: {result.data?.auditId}
                        </p>
                        <p className="text-green-600 text-sm mt-2">
                          Seu tema será criado e entregue em aproximadamente 2
                          minutos.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-center">
                      <div className="text-red-600 mr-3">❌</div>
                      <div>
                        <h4 className="font-medium text-red-800">
                          Erro no Provisionamento
                        </h4>
                        <p className="text-red-700 text-sm mt-1">
                          {result.error}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Informações */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-3 text-blue-800">
                💡 Como Funciona
              </h3>
              <ul className="space-y-2 text-blue-700 text-sm">
                <li>• ⚡ Provisionamento automático em ~2 minutos</li>
                <li>• 🎨 Personalização baseada em cores e segmento</li>
                <li>• 📱 Tema responsivo e otimizado para conversão</li>
                <li>• 🔄 Versionamento automático via GitHub</li>
                <li>• 📊 Logs de auditoria completos</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
