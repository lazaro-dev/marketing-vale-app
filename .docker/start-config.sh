#!/bin/sh
npm uninstall bcrypt --force
npm install bcrypt --force
npx prisma generate