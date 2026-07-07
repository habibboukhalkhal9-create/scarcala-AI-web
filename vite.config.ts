import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'mock-analyze-api',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === '/api/analyze' && req.method === 'POST') {
            // Buffer POST request data
            let body = '';
            req.on('data', chunk => {
              body += chunk;
            });
            req.on('end', () => {
              // Read headers to check if offline simulation is requested
              const isOffline = req.headers['x-mock-offline'] === 'true';

              setTimeout(() => {
                if (isOffline) {
                  res.writeHead(503, { 'Content-Type': 'application/json' });
                  res.end(JSON.stringify({ error: 'Service Unavailable' }));
                } else {
                  res.writeHead(200, { 'Content-Type': 'application/json' });
                  res.end(JSON.stringify({
                    accuracy: 0.79, // fixed overall AI accuracy metric
                    scarType: 'Keloid',
                    severity: 'Moderate',
                    height: '2.4mm',
                    colorVariation: 'Erythematous (Red-Pinkish)',
                    pliability: 'Firm (Reduced)',
                    surfaceArea: '3.8 cm²',
                    recommendedRoutine: 'Keloid & Hypertrophic Daily Care',
                    analysisDate: new Date().toISOString(),
                    recommendations: [
                      'Apply medical-grade silicone gel twice daily after washing.',
                      'Keep the scar covered with silicone gel sheets during sleep.',
                      'Massage the scar gently in circular motions for 5 minutes daily.',
                      'Strictly apply broad-spectrum SPF 50+ when exposed to UV light.',
                      'Avoid tension-inducing exercises in the scar area.'
                    ]
                  }));
                }
              }, 2000); // 2 seconds realistic analysis delay
            });
          } else {
            next();
          }
        });
      }
    }
  ]
})
