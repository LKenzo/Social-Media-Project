import { Injectable } from '@nestjs/common';
import { PrismaClient } from 'src/generated/prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { configDotenv } from 'dotenv';

@Injectable()
export class PrismaService extends PrismaClient {
     constructor(){
        configDotenv();
        const adapter = new PrismaMariaDb({
            host: process.env.DB_HOST,
            database: process.env.DB_NAME,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            port:  parseInt(process.env.DB_PORT ?? "3306"),
            connectionLimit: 2,
        })
        super({adapter});
     }
}