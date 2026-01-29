import dotenv from 'dotenv';
import path from 'path';

dotenv.config({path:path.join(process.cwd(), '.env')});

const myConfig = {
    env: process.env.NODE_ENV || "development",
    port: process.env.PORT ? Number(process.env.PORT) : 5000,
}

export default myConfig;