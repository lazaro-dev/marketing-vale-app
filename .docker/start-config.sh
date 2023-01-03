#!/bin/sh
npm uninstall bcrypt
npm install bcrypt --force
npx prisma generate