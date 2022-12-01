#!/bin/sh

npm uninstall bcrypt

npm install bcrypt

npx prisma2 generate

# npm run dev