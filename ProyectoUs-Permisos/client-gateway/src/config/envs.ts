/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import 'dotenv/config';
import * as joi from 'joi';

interface EnvVars {
  PORT: number;
  DATABASE_URL: string;
  USER_SERVICE_HOST:string;
  USER_SERVICE_PORT:number;
}

// TODO: Validar mediante un esquema
const envSchema = joi
  .object({
    PORT: joi.number().required(),
    //DATABASE_URL: joi.string().required(),
    USER_SERVICE_HOST: joi.string().required(),
    USER_SERVICE_PORT: joi.number().required(),
  })
  .unknown(true);

const { error, value } = envSchema.validate(process.env);

const envVars: EnvVars = value;

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

export const envs = {
  port: envVars.PORT,
  //databaseUrl: envVars.DATABASE_URL,
  USER_SERVICE_HOST : envVars.USER_SERVICE_HOST,
  USER_SERVICE_PORT : envVars.USER_SERVICE_PORT,
};
