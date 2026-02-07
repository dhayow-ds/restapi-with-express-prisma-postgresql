import "dotenv/config";
const config = {
    env: process.env.NODE_ENV || 'development',
    baseUrl: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    databaseUrl: process.env.DATABASE_URL as string,
    port: parseInt(process.env.PORT as string) || 3000,
}
export default config;