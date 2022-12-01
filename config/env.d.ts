declare global {
    namespace NodeJS {
        interface ProcessEnv {
            NODE_ENV?: 'production' | 'development'
            PORT?: string
            HOST?: string
            DATABASE_URL?: string
            PRIVATE_KEY?: string
        }
    }
}

export {}