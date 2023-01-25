declare global {
    namespace NodeJS {
        interface ProcessEnv {
            NODE_ENV?: 'production' | 'development'
            PORT?: string
            HOST?: string
            DATABASE_URL?: string
            PRIVATE_KEY?: string
            LINK_RESET_PASSWORD?: string
            SMTP_HOST?: string
            SMTP_PORT?: string
            SMTP_USERNAME?: string
            SMTP_PASSWORD?: string
            DEFAULT_FROM_EMAIL?: string
            DEFAULT_TO_EMAIL?: string
            AWS_ACCESS_KEY_ID?: string
            AWS_SECRET_ACCESS_KEY?: string
            AWS_DEFAULT_REGION?: string
            AWS_BUCKET?: string
            AWS_USE_PATH_STYLE_ENDPOINT?: string
        }
    }
}

export {}