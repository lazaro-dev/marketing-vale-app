# **Marketing Node API**

> ## Start local do projeto
    1. Windows
```bash
    sh dev-server.sh -u
```

    2. Linux
```bash
    chmod +x dev-server.sh
``` 
```bash
    sudo ./dev-server.sh -u
```

**Obs**: Para remover containers basta trocar a flag `-u` por `-d`.

> ## Testes 
    1. Pasta root 'tests'
    2. Extensão de arquivo '.spec.ts' ou '.test.ts'
    3. npm run test

> ## Banco de Dados
    1. Rodar migrations localmente
```bash
    npx prisma migrate dev --name 'design_app'
```
    2. Rodar Seeders
```bash
    npx prisma db seed
```

    3. Resetar as migrations e Seeders
```bash
    npx prisma migrate reset --force
```

**Obs**: Para mais opções de comandos acessar https://www.prisma.io/docs

> ## Informações Gerais
    BASE_URL_LOCAL = http://127.0.0.1:3000/api/v1