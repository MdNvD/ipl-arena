-- Add GITHUB to AuthProvider enum without breaking existing values
ALTER TYPE "AuthProvider" ADD VALUE IF NOT EXISTS 'GITHUB';
