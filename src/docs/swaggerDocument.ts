// import { responses } from "./ts/components/responses";
// import { Error } from "./ts/components/schemas/Error";

import swaggerJSDoc from 'swagger-jsdoc';

export const swaggerDefinition = {
    openapi: '3.0.1',
    info: {
        version: '1.0.0',
        title: 'Design App',
        description: 'Application belongs to River Studios',
        termsOfService: ''
    },
    host: `${process.env.HOST}:${process.env.PORT}`, // the host or url of the app
    basePath: '/api/v1/',
}

export const options = {
    swaggerDefinition,
    apis: ['./**/*.yaml'],
};

export const swaggerSpec = swaggerJSDoc(options);