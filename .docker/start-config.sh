#!/bin/sh

npm uninstall bcrypt

npm install bcrypt

npx prisma generate

# npm run dev