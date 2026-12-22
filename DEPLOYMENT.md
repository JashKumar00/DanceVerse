# Staging checklist

1. Use a separate MongoDB database with restricted credentials. Never reuse a development database containing seeded accounts.
2. Set NODE_ENV=production before starting the API. Supply MONGODB_URI, JWT_SECRET, JWT_EXPIRE and PORT through your host’s secret and environment settings. Keep payment secrets on the server. Leave payment keys unset unless testing checkout with test credentials.
3. Run npm install --prefix backend followed by npm start --prefix backend. Keep this service behind your HTTPS reverse proxy.
4. Run npm install --prefix frontend and npm run build --prefix frontend. Serve frontend/dist at the site root. Forward /api/ requests to the backend with the original path intact. For other missing paths, serve index.html so direct links to React routes work. The development proxy does not run after deployment.
5. Check /api/health and the database connection logs separately. Test a direct visit to /classes, sign-in and attendance using fictional records. Verify that unauthorized accounts cannot edit a class.

Before handling real student records, review access control, allowed origins, data retention and backups. The local preview and automated route tests do not validate a production deployment.
