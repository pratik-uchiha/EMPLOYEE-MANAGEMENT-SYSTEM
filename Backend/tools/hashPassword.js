#!/usr/bin/env node
// Small helper: generate an argon2id hash for a password and print a SQL UPDATE
// Usage: node tools/hashPassword.js <newPassword> <username>

import argon2 from 'argon2';
import fs from 'fs';

async function main() {
  const args = process.argv.slice(2);
  if (args.length < 2) {
    console.log('Usage: node hashPassword.js <newPassword> <username>');
    process.exit(1);
  }
  const [newPassword, username] = args;
  try {
    const hash = await argon2.hash(newPassword);
    console.log('Argon2 hash (copy this into your DB):\n');
    console.log(hash + '\n');
    console.log('-- SQL to set this password for a username (run in your MySQL client):\n');
    console.log(
      `UPDATE data_pegawai SET password = '${hash}' WHERE username = '${username}';`
    );
    console.log('\n-- After running the UPDATE, you may need to clear session rows for that user in the sessions table.');
  } catch (err) {
    console.error('Error hashing password:', err);
    process.exit(2);
  }
}

main();
