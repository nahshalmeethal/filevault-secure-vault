-- FileVault — database schema (v4.11.0)
--
-- This file mirrors backend/app/core/database.py exactly: the same
-- 9 tables, the same columns, types, primary keys, foreign keys
-- and NOT NULL constraints that SQLAlchemy's Base.metadata.create_all()
-- creates on startup. It is for inspection and for setting up a
-- database by hand (for example, a fresh SQLite file):
--
--     sqlite3 backend/storage/filevault.db < backend/sql/schema.sql
--
-- The app itself does not need this file: init_db() in database.py
-- creates the same tables automatically, and Postgres (when
-- FILEVAULT_DATABASE_URL points at a postgres:// URL) gets the same
-- tables through create_all() as well.
--
-- Defaults: the defaults in database.py are applied by SQLAlchemy in
-- Python when a row is created, not as DDL DEFAULT clauses, so this
-- file has no DEFAULT clauses either — exactly like create_all():
--   users.totp_enabled        False
--   files.size                0, files.content_type "application/octet-stream",
--                             files.label "", files.category "", files.notes "",
--                             files.client_encrypted False, files.current_version 1
--   file_versions.size        0
--   share_links.download_count 0, share_links.is_active True
--   audit_log.detail          ""
--   appearance_settings.settings "{}"
--   webauthn_credentials.sign_count 0, webauthn_credentials.name ""
-- Encrypted file blobs are NOT in the database: they live on disk
-- under backend/storage/files/ or in Cloudflare R2 when the R2
-- variables are set (see core/blobstore.py). Only the avatar
-- image bytes live in the database (user_avatars.data), and
-- passkey public keys (webauthn_credentials.public_key) — no
-- biometric data ever leaves the user's device.
--
-- SQLite-compatible. Safe to run more than once
-- (CREATE TABLE IF NOT EXISTS).

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
    username VARCHAR(64) NOT NULL,
    password_hash TEXT NOT NULL,
    created_at DATETIME NOT NULL,
    totp_secret VARCHAR(64),
    totp_enabled BOOLEAN NOT NULL,
    backup_codes TEXT,
    PRIMARY KEY (username)
);

CREATE TABLE IF NOT EXISTS files (
    file_id VARCHAR(32) NOT NULL,
    owner VARCHAR(64) NOT NULL,
    filename VARCHAR(255) NOT NULL,
    size INTEGER NOT NULL,
    content_type VARCHAR(128),
    label VARCHAR(100),
    category VARCHAR(50),
    notes VARCHAR(500),
    client_encrypted BOOLEAN NOT NULL,
    current_version INTEGER NOT NULL,
    created_at DATETIME NOT NULL,
    PRIMARY KEY (file_id),
    FOREIGN KEY(owner) REFERENCES users (username)
);

CREATE TABLE IF NOT EXISTS file_versions (
    id INTEGER NOT NULL,
    file_id VARCHAR(32) NOT NULL,
    version INTEGER NOT NULL,
    blob_name VARCHAR(64) NOT NULL,
    size INTEGER NOT NULL,
    created_at DATETIME NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY(file_id) REFERENCES files (file_id)
);

CREATE TABLE IF NOT EXISTS share_links (
    token VARCHAR(32) NOT NULL,
    file_id VARCHAR(32) NOT NULL,
    owner VARCHAR(64) NOT NULL,
    password_hash TEXT NOT NULL,
    blob_name VARCHAR(64) NOT NULL,
    expires_at DATETIME,
    download_count INTEGER NOT NULL,
    is_active BOOLEAN NOT NULL,
    created_at DATETIME NOT NULL,
    PRIMARY KEY (token),
    FOREIGN KEY(file_id) REFERENCES files (file_id),
    FOREIGN KEY(owner) REFERENCES users (username)
);

CREATE TABLE IF NOT EXISTS audit_log (
    id INTEGER NOT NULL,
    timestamp DATETIME NOT NULL,
    action VARCHAR(64) NOT NULL,
    user VARCHAR(64) NOT NULL,
    file_id VARCHAR(32),
    detail VARCHAR(500),
    PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS appearance_settings (
    username VARCHAR(64) NOT NULL,
    settings TEXT NOT NULL,
    updated_at DATETIME NOT NULL,
    PRIMARY KEY (username),
    FOREIGN KEY(username) REFERENCES users (username)
);

CREATE TABLE IF NOT EXISTS user_avatars (
    username VARCHAR(64) NOT NULL,
    content_type VARCHAR(64) NOT NULL,
    data BLOB NOT NULL,
    updated_at DATETIME NOT NULL,
    PRIMARY KEY (username),
    FOREIGN KEY(username) REFERENCES users (username)
);

CREATE TABLE IF NOT EXISTS webauthn_credentials (
    credential_id VARCHAR(255) NOT NULL,
    username VARCHAR(64) NOT NULL,
    public_key TEXT NOT NULL,
    algorithm INTEGER NOT NULL,
    sign_count INTEGER NOT NULL,
    transports TEXT,
    name VARCHAR(100),
    created_at DATETIME NOT NULL,
    PRIMARY KEY (credential_id),
    FOREIGN KEY(username) REFERENCES users (username)
);

CREATE TABLE IF NOT EXISTS file_pins (
    file_id VARCHAR(32) NOT NULL,
    owner VARCHAR(64) NOT NULL,
    pinned_at DATETIME NOT NULL,
    PRIMARY KEY (file_id),
    FOREIGN KEY(file_id) REFERENCES files (file_id),
    FOREIGN KEY(owner) REFERENCES users (username)
);
