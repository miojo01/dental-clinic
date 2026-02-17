/** @type {import('next').NextConfig} */
const nextConfig = {
  // Remova o reactCompiler por enquanto para destravar a CPU
  typescript: {
    ignoreBuildErrors: true, // Isso ajuda a passar pela fase de "compiling" mais rápido no dev
  }
};

export default nextConfig;