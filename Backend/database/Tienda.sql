CREATE DATABASE  IF NOT EXISTS `tienda` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `tienda`;
-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: tienda
-- ------------------------------------------------------
-- Server version	9.7.1

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
SET @MYSQLDUMP_TEMP_LOG_BIN = @@SESSION.SQL_LOG_BIN;
SET @@SESSION.SQL_LOG_BIN= 0;

--
-- GTID state at the beginning of the backup 
--

SET @@GLOBAL.GTID_PURGED=/*!80000 '+'*/ '95d55a0a-bc7a-11f1-9a46-309c23b44d60:1-204';

--
-- Table structure for table `categorias`
--

DROP TABLE IF EXISTS `categorias`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categorias` (
  `idCategorias` int NOT NULL AUTO_INCREMENT,
  `Nombre` varchar(100) NOT NULL,
  `Descripcion` varchar(255) DEFAULT NULL,
  `Activo` tinyint NOT NULL DEFAULT '1',
  PRIMARY KEY (`idCategorias`),
  UNIQUE KEY `uk_categorias_nombre` (`Nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categorias`
--

LOCK TABLES `categorias` WRITE;
/*!40000 ALTER TABLE `categorias` DISABLE KEYS */;
INSERT INTO `categorias` VALUES (1,'Notebooks','Computadoras portatiles',1),(2,'Celulares y Smartphones','Telefonos celulares y smartphones',1),(3,'Perifericos','Teclados, mouse y otros perifericos',1),(4,'Monitores','Monitores y pantallas',1),(5,'Accesorios','Accesorios para computadoras y dispositivos',1),(7,'Tinta Color','Cartuchos de tinta para impresoras.',1),(8,'UPS','Unidades Controladoras de voltaje y reserva de energía para emergencias',1),(10,'Parlantes y Auriculares','Parlantes y Auriculares',1);
/*!40000 ALTER TABLE `categorias` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `detalle_pedido`
--

DROP TABLE IF EXISTS `detalle_pedido`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `detalle_pedido` (
  `idDetalle_pedido` int NOT NULL AUTO_INCREMENT,
  `Pedido_id` int NOT NULL,
  `Producto_id` int NOT NULL,
  `Cantidad` int NOT NULL,
  `Precio_unitario` decimal(10,2) NOT NULL,
  `Subtotal` decimal(12,2) NOT NULL,
  PRIMARY KEY (`idDetalle_pedido`),
  UNIQUE KEY `uk_pedido_producto` (`Pedido_id`,`Producto_id`),
  KEY `idx_detalle_pedido` (`Pedido_id`),
  KEY `idx_detalle_producto` (`Producto_id`),
  CONSTRAINT `fk_detalle_pedido` FOREIGN KEY (`Pedido_id`) REFERENCES `pedidos` (`idPedidos`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_detalle_producto` FOREIGN KEY (`Producto_id`) REFERENCES `productos` (`idProductos`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=35 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `detalle_pedido`
--

LOCK TABLES `detalle_pedido` WRITE;
/*!40000 ALTER TABLE `detalle_pedido` DISABLE KEYS */;
INSERT INTO `detalle_pedido` VALUES (1,1,1,1,850000.00,850000.00),(2,1,8,2,18000.00,36000.00),(3,2,4,1,650000.00,650000.00),(4,2,7,1,25000.00,25000.00),(5,3,10,1,220000.00,220000.00),(6,3,8,1,18000.00,18000.00),(7,3,13,1,45000.00,45000.00),(8,4,2,1,920000.00,920000.00),(9,4,9,1,75000.00,75000.00),(10,5,5,1,1200000.00,1200000.00),(11,5,14,1,95000.00,95000.00),(12,6,3,1,780000.00,780000.00),(13,6,15,2,30000.00,60000.00),(14,7,6,1,580000.00,580000.00),(15,7,8,1,18000.00,18000.00),(16,8,11,1,280000.00,280000.00),(17,8,14,2,95000.00,190000.00),(20,10,3,2,780000.00,1560000.00),(21,10,7,1,25000.00,25000.00),(22,11,1,2,850000.00,1700000.00),(23,12,1,3,850000.00,2550000.00),(24,13,2,2,920000.00,1840000.00),(25,14,8,2,18000.00,36000.00),(26,15,13,5,45000.00,225000.00),(27,16,1,1,850000.00,850000.00),(28,17,7,1,25000.00,25000.00),(29,18,14,1,95000.00,95000.00),(30,19,3,2,780000.00,1560000.00),(31,20,3,2,780000.00,1560000.00),(32,21,15,1,30000.00,30000.00),(33,22,16,2,85000.00,170000.00),(34,23,15,1,30000.00,30000.00);
/*!40000 ALTER TABLE `detalle_pedido` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pedidos`
--

DROP TABLE IF EXISTS `pedidos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pedidos` (
  `idPedidos` int NOT NULL AUTO_INCREMENT,
  `Usuario_id` int NOT NULL,
  `Fecha` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `Estado` varchar(45) NOT NULL DEFAULT 'Pendiente',
  `Total` decimal(12,2) NOT NULL DEFAULT '0.00',
  `Direccion` varchar(255) DEFAULT NULL,
  `Ciudad` varchar(100) DEFAULT NULL,
  `Codigo_Postal` varchar(45) DEFAULT NULL,
  `Metodo_pago` varchar(30) DEFAULT NULL,
  PRIMARY KEY (`idPedidos`),
  KEY `idx_pedidos_usuario` (`Usuario_id`),
  KEY `idx_pedidos_fecha` (`Fecha`),
  KEY `idx_pedidos_estado` (`Estado`),
  CONSTRAINT `fk_pedidos_usuario` FOREIGN KEY (`Usuario_id`) REFERENCES `usuarios` (`idUsuarios`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pedidos`
--

LOCK TABLES `pedidos` WRITE;
/*!40000 ALTER TABLE `pedidos` DISABLE KEYS */;
INSERT INTO `pedidos` VALUES (1,1,'2026-09-20 10:30:00','Entregado',886000.00,'Av. Corrientes 1234','Buenos Aires','C1043','Tarjeta de Crédito'),(2,2,'2026-09-21 14:15:00','Entregado',675000.00,'San Martín 567','Córdoba','X5000','Transferencia'),(3,3,'2026-09-22 09:45:00','Enviado',283000.00,'Av. 7 nro 890','La Plata','B1900','Tarjeta de Débito'),(4,4,'2026-09-23 16:20:00','Pagado',995000.00,'Bv. Oroño 432','Rosario','S2000','Mercado Pago'),(5,5,'2026-09-24 11:10:00','Entregado',1295000.00,'San Lorenzo 789','Mendoza','M5500','Tarjeta de Crédito'),(6,1,'2026-09-25 13:40:00','Enviado',840000.00,'Av. Corrientes 1234','Buenos Aires','C1043','Efectivo'),(7,2,'2026-09-26 18:05:00','Pendiente',598000.00,'San Martín 567','Córdoba','X5000','Transferencia'),(8,3,'2026-09-27 12:30:00','Entregado',470000.00,'Av. 7 nro 890','La Plata','B1900','Tarjeta de Crédito'),(10,1,'2026-10-14 17:34:19','Pendiente',1585000.00,'Av. Colón 1234','Mar del Plata','7600','Transferencia'),(11,11,'2026-11-03 17:26:08','Pendiente',1700000.00,'San Martín 1234','Mar del Plata','7600','Pendiente'),(12,11,'2026-11-03 18:50:47','Pendiente',2550000.00,'San Martin 123','Moron','1686','Pendiente'),(13,11,'2026-11-03 22:24:28','Pendiente',1840000.00,'San Martín 1234','Mar del Plata','7600','Pendiente'),(14,11,'2026-11-03 22:59:29','Pendiente',36000.00,'San Martin 123','Moron','1686','Pendiente'),(15,11,'2026-11-03 23:13:19','Pendiente',225000.00,'San Martin 123','Moron','1686','Pendiente'),(16,11,'2026-11-03 23:32:58','Pendiente',850000.00,'Av. Colón 1234','Mar del Plata','7600','Transferencia'),(17,11,'2026-11-03 23:35:38','Pendiente',25000.00,'San Martin 123','Moron','1686','Pendiente'),(18,11,'2026-11-03 23:40:36','Pendiente',95000.00,'San Martin 123','Moron','1686','Pendiente'),(19,11,'2026-11-04 08:16:09','Pendiente',1560000.00,'San Martín 1234','Mar del Plata','7600','Pendiente'),(20,11,'2026-11-04 08:49:47','Pendiente',1560000.00,'San Martin 123','Moron','1686','Pendiente'),(21,11,'2026-11-05 20:31:04','Pendiente',30000.00,'San Martin 123','Moron','1686','Pendiente'),(22,11,'2026-11-05 22:01:31','Pendiente',170000.00,'San Martin 123','Moron','1686','Pendiente'),(23,11,'2026-11-05 22:05:48','Enviado',30000.00,'San Martin 123','Moron','1686','Pendiente');
/*!40000 ALTER TABLE `pedidos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `productos`
--

DROP TABLE IF EXISTS `productos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `productos` (
  `idProductos` int NOT NULL AUTO_INCREMENT,
  `Nombre` varchar(145) NOT NULL,
  `Descripcion` varchar(400) NOT NULL,
  `Precio` decimal(10,2) NOT NULL,
  `Stock` int NOT NULL DEFAULT '0',
  `Imagen` varchar(200) NOT NULL,
  `Categoria_id` int NOT NULL,
  `Activo` tinyint NOT NULL DEFAULT '1',
  `Fecha_creacion` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`idProductos`),
  KEY `idx_productos_categoria` (`Categoria_id`),
  KEY `idx_productos_nombre` (`Nombre`),
  CONSTRAINT `fk_productos_categoria` FOREIGN KEY (`Categoria_id`) REFERENCES `categorias` (`idCategorias`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `productos`
--

LOCK TABLES `productos` WRITE;
/*!40000 ALTER TABLE `productos` DISABLE KEYS */;
INSERT INTO `productos` VALUES (1,'Notebook Lenovo IdeaPad','Notebook Lenovo de 15 pulgadas',850000.00,4,'uploads/productos/lenovo-ideapad.jpg',1,0,'2026-10-14 11:46:06'),(2,'Notebook HP 15','Notebook HP de 15 pulgadas',920000.00,20,'uploads/productos/notebook-hp-15.jpg',1,1,'2026-10-14 11:46:06'),(3,'Notebook ASUS VivoBook','Notebook ASUS para uso PROFESIONAL',780000.00,4,'uploads/productos/asus-vivobook.jpg',1,1,'2026-10-14 11:46:06'),(4,'Samsung Galaxy A55','Smartphone Samsung Galaxy A55',650000.00,15,'uploads/productos/samsung-galaxy-a55.jpg',2,1,'2026-10-14 11:46:06'),(5,'iPhone 15','Apple iPhone 15',1200000.00,6,'uploads/productos/iphone-15.jpg',2,1,'2026-10-14 11:46:06'),(6,'Motorola Edge 50','Smartphone Motorola Edge 50',580000.00,10,'uploads/productos/motorola-edge-50.jpg',2,1,'2026-10-14 11:46:06'),(7,'Teclado Logitech K120','Teclado USB Logitech',25000.00,27,'uploads/productos/logitech-k120.jpg',3,1,'2026-10-14 11:46:06'),(8,'Mouse Logitech M185','Mouse inalambrico Logitech',18000.00,38,'uploads/productos/logitech-m185.jpg',3,1,'2026-10-14 11:46:06'),(9,'Teclado Redragon Kumara','Teclado mecanico gamer',75000.00,20,'uploads/productos/redragon-kumara.jpg',3,1,'2026-10-14 11:46:06'),(10,'Monitor Samsung 24','Monitor Samsung Full HD de 24 pulgadas',220000.00,12,'uploads/productos/monitor-samsung-24.jpg',4,1,'2026-10-14 11:46:06'),(11,'Monitor LG 27','Monitor LG Full HD de 27 pulgadas',280000.00,10,'uploads/productos/monitor-lg-27.jpg',4,1,'2026-10-14 11:46:06'),(12,'Monitor ASUS 24 Gaming','Monitor ASUS para gaming',350000.00,7,'uploads/productos/monitor-asus-24.jpg',4,1,'2026-10-14 11:46:06'),(13,'Webcam Logitech C270','Camara web HD',45000.00,20,'uploads/productos/logitech-c270.jpg',5,1,'2026-10-14 11:46:06'),(14,'Auriculares HyperX','Auriculares gaming HyperX',95000.00,14,'uploads/productos/auriculares-hyperx.jpg',5,1,'2026-10-14 11:46:06'),(15,'Hub USB 3.0','Hub USB con multiples puertos',30000.00,33,'uploads/productos/hub-usb-3.jpg',5,1,'2026-10-14 11:46:06'),(16,'Tableta Gráfica XP-Pen Deco 01 V2','Tableta gráfica digitalizadora con lápiz sensible a la presión, ideal para dibujo digital, ilustración y diseño gráfico.',85000.00,13,'uploads/productos/tableta-grafica.jpg',2,1,'2026-10-15 22:03:41'),(19,'Notebook Lenovo IdeaPad 77','Notebook con procesador Intel Core i5, 8 GB RAM y SSD 512 GB',900000.00,10,'uploads/productos/6f12c876f259425395958b8c6e10fecd.webp',1,1,'2026-11-12 22:34:26');
/*!40000 ALTER TABLE `productos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `idUsuarios` int NOT NULL AUTO_INCREMENT,
  `Nombre` varchar(100) NOT NULL,
  `Apellido` varchar(100) NOT NULL,
  `Email` varchar(145) NOT NULL,
  `Password` varchar(255) NOT NULL,
  `Rol` varchar(20) NOT NULL DEFAULT 'cliente',
  `Activo` tinyint NOT NULL DEFAULT '1',
  `Fecha_Creacion` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`idUsuarios`),
  UNIQUE KEY `uk_usuarios_email` (`Email`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE;
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
INSERT INTO `usuarios` VALUES (1,'Juan','Perez','juan.perez@email.com','$argon2id$v=19$m=65536,t=3,p=4$81pY0XSXdRYnuDOJLtpHUQ$BIeZoyxEte34xZMDVwBpJSjbIwf2i8nhjaufDaoKIzs','cliente',1,'2026-10-14 11:46:06'),(2,'Maria','Gomez','maria.gomez@email.com','$argon2id$v=19$m=65536,t=3,p=4$81pY0XSXdRYnuDOJLtpHUQ$BIeZoyxEte34xZMDVwBpJSjbIwf2i8nhjaufDaoKIzs','cliente',1,'2026-10-14 11:46:06'),(3,'Carlos','Rodriguez','carlos.rodriguez@email.com','$argon2id$v=19$m=65536,t=3,p=4$81pY0XSXdRYnuDOJLtpHUQ$BIeZoyxEte34xZMDVwBpJSjbIwf2i8nhjaufDaoKIzs','cliente',1,'2026-10-14 11:46:06'),(4,'Laura','Fernandez','laura.fernandez@email.com','$argon2id$v=19$m=65536,t=3,p=4$81pY0XSXdRYnuDOJLtpHUQ$BIeZoyxEte34xZMDVwBpJSjbIwf2i8nhjaufDaoKIzs','cliente',1,'2026-10-14 11:46:06'),(5,'Sergio','Martinez','sergio.martinez@email.com','$argon2id$v=19$m=65536,t=3,p=4$81pY0XSXdRYnuDOJLtpHUQ$BIeZoyxEte34xZMDVwBpJSjbIwf2i8nhjaufDaoKIzs','cliente',1,'2026-10-14 11:46:06'),(7,'Mickey','Mouse','mickey.mouse@example.com','$argon2id$v=19$m=65536,t=3,p=4$HEWB9fOLL4B36kycpbSVzQ$UtVJSkWRzL3KcsRwBJiNq+d2Y3cxGIo2uN2tWJUCp1s','cliente',1,'2026-10-15 22:21:26'),(8,'Pedro','Prueba','pedro.prueba@email.com','$argon2id$v=19$m=65536,t=3,p=4$q26Bwz3AgAR6EXRPxNvgaw$CgfdETUfhU1tcGFzKcwdfqDKf0L1/+jPT3ANSOnbTN0','cliente',1,'2026-10-27 10:49:38'),(9,'Sergio','Prueba','sergio.prueba@email.com','$argon2id$v=19$m=65536,t=3,p=4$4J0rBqszsSZhz4aytpxBCQ$3mrTg3LWvKgVOCzFYGCmLFfQYqMN9a+Hfo7WKTZUjt4','cliente',1,'2026-10-27 23:22:34'),(10,'Morty','Smith','morty@gmail.com','$argon2id$v=19$m=65536,t=3,p=4$aQyAuHPYQA2nZu7xB12jFA$kgxqh1O6xbAuh+frT0rTfJwuqquePlzWMCOeTIgD4FI','cliente',1,'2026-10-29 19:21:49'),(11,'Pedro Luis','Prueba one','pedro@correo.com','$argon2id$v=19$m=65536,t=3,p=4$4eGxczB142QmpxgK9L+ReA$drA+h3wSCrFyMe5H8gzf2J2s818YGHpcbbG1uefpIVg','cliente',1,'2026-10-29 22:52:41'),(12,'Bruce','Wayne','batman@gmail.com','$argon2id$v=19$m=65536,t=3,p=4$homwhqvPnauBBg8b00ONSQ$XvV671qJwF9SXmjMzFyARtV5xcNuC6gHz036n3Kxruk','admin',1,'2026-11-11 17:29:31');
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;
UNLOCK TABLES;
SET @@SESSION.SQL_LOG_BIN = @MYSQLDUMP_TEMP_LOG_BIN;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-11-26 22:24:36
