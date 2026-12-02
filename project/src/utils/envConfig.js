import { loadEnvFile } from 'node:process';
import { fileURLToPath } from 'node:url';

// Load the .env file
try {
    loadEnvFile(fileURLToPath(new URL('../../.env', import.meta.url)));
} catch {
    console.warn("No .env file found at the directory. This is not an error if you're running in a server with environment variables setted.");
}