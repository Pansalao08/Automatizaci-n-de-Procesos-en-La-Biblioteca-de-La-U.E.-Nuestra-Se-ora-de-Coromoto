Sistema de Gestión y Digitalización de Biblioteca

Este proyecto surge como solución a la necesidad de modernizar el registro de la biblioteca, migrando de un sistema manual en papel a una base de datos digital eficiente, rápida y segura.

Lógica de Negocio del Software

Nuestro sistema se basará en los siguientes pilares:

1-) Gestión de Inventario (Libros):

  - Registro: Cada libro ingresado al sistema debe contar con campos obligatorios: Título, Autor, ISBN/Código único, Editorial, Año de publicación y Categoría.
   
  - Disponibilidad: El software debe manejar estados en tiempo real para cada ejemplar (Disponible, Prestado, En Mantenimiento).

2-) Gestión de Usuarios (Lectores)

El sistema registrará a los usuarios autorizados (estudiantes, profesores, personal) mediante un identificador único (Cédula), Nombre, Correo electrónico y Teléfono.

3-) Proceso de Préstamos y Devoluciones

  - Restricción de Préstamo: Un usuario solo puede solicitar un libro si su estado está como "Disponible".
   
  - Flujo del Préstamo: Al realizar un préstamo, el estado del libro cambia automáticamente a "Prestado", se registra la fecha de salida y se calcula una fecha límite de devolución.
   
  - Flujo de Devolución: Al retornar el libro, su estado vuelve a "Disponible". 

4-) Consultas y Búsquedas Rápidas:

El software permitirá a los administradores buscar libros de forma inmediata mediante filtros clave: por Título, por Autor o mediante el escaneo/ingreso de su Código Único, eliminando la búsqueda manual en ficheros físicos.

---
*Proyecto de Programación - Base de Datos para Gestión Bibliotecaria.*
