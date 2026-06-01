CREATE DATABASE IF NOT EXISTS SCMS;
USE SCMS;

CREATE TABLE IF NOT EXISTS Supplier (
  supplierCode VARCHAR(50) PRIMARY KEY,
  supplierName VARCHAR(100) NOT NULL,
  telephone VARCHAR(20) NOT NULL,
  address VARCHAR(255) NOT NULL,
  email VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS Shipment (
  shipmentNumber VARCHAR(50) PRIMARY KEY,
  shipmentDate DATE NOT NULL,
  shipmentStatus VARCHAR(50) NOT NULL,
  destination VARCHAR(255) NOT NULL,
  supplierCode VARCHAR(50) NOT NULL,
  FOREIGN KEY (supplierCode) REFERENCES Supplier(supplierCode)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS Delivery (
  deliveryCode VARCHAR(50) PRIMARY KEY,
  deliveryDate DATE NOT NULL,
  quantityDelivered INT NOT NULL,
  deliveryStatus VARCHAR(50) NOT NULL,
  shipmentNumber VARCHAR(50) NOT NULL,
  FOREIGN KEY (shipmentNumber) REFERENCES Shipment(shipmentNumber)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);
