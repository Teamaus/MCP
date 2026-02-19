-- ============================================================
-- SQLite Schema (Single File - Final Version)
-- - Entity-based naming
-- - CaseFileID replaces CaseID / CaseFile_ID
-- - All IDs are TEXT and come from JSON
-- - Junction table: Customer_CaseFile
-- - Full constraints + relations
-- ============================================================

PRAGMA foreign_keys = ON;

BEGIN TRANSACTION;

-- =========================
-- Drop tables (safe order)
-- =========================
DROP TABLE IF EXISTS Customer_CaseFile;
DROP TABLE IF EXISTS Product;
DROP TABLE IF EXISTS Insurance;
DROP TABLE IF EXISTS CaseFile;
DROP TABLE IF EXISTS Customer;

-- =========================
-- Customer
-- =========================
CREATE TABLE Customer (
  CustomerID TEXT PRIMARY KEY,                  -- e.g. C0001
  Name       TEXT NOT NULL,

  CONSTRAINT CK_CustomerID
    CHECK (CustomerID GLOB 'C[0-9][0-9][0-9][0-9]')
);

-- =========================
-- CaseFile
-- =========================
CREATE TABLE CaseFile (
  CaseFileID TEXT PRIMARY KEY,                  -- e.g. K1001

  CONSTRAINT CK_CaseFileID
    CHECK (CaseFileID GLOB 'K[0-9][0-9][0-9][0-9]')
);

-- =========================
-- Junction: Customer ↔ CaseFile (M:N)
-- =========================
CREATE TABLE Customer_CaseFile (
  CustomerID TEXT NOT NULL,
  CaseFileID TEXT NOT NULL,

  PRIMARY KEY (CustomerID, CaseFileID),

  FOREIGN KEY (CustomerID)
    REFERENCES Customer(CustomerID)
    ON DELETE CASCADE
    ON UPDATE CASCADE,

  FOREIGN KEY (CaseFileID)
    REFERENCES CaseFile(CaseFileID)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

-- =========================
-- Product (belongs to one CaseFile)
-- =========================
CREATE TABLE Product (
  ProductID  TEXT PRIMARY KEY,                 -- e.g. P510112
  type       TEXT NOT NULL,
  Amount     INTEGER NOT NULL,
  CaseFileID TEXT NOT NULL,

  CONSTRAINT CK_ProductID
    CHECK (ProductID GLOB 'P[0-9][0-9][0-9][0-9][0-9][0-9]'),

  CONSTRAINT CK_ProductType
    CHECK (type IN ('Madad','Ribit','Agach')),

  CONSTRAINT CK_ProductAmount
    CHECK (Amount > 0),
