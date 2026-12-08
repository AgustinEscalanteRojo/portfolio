---
title: RentCar
summary: Plataforma full stack para alquilar coches, motos y furgonetas entre particulares por días. Nació como proyecto del bootcamp en 2023 y en 2026 la he mejorado y desplegado.
date: 2026-12-01
period: 2023 — 2026
kind: Proyecto de bootcamp
tags: [React, TypeScript, Vite, Node.js, Express, MongoDB, JWT]
cover: ../../assets/projects/rentcar-catalogo-oscuro.jpg
gallery:
  - src: ../../assets/projects/rentcar-portada.jpg
    caption: Portada con buscador por tipo de vehículo y día de la semana.
  - src: ../../assets/projects/rentcar-catalogo.jpg
    caption: Catálogo en modo claro, con filtros por tipo, combustible, cambio, estilo y día libre.
url: https://rent-car-frontend-green.vercel.app
repo: https://github.com/AgustinEscalanteRojo/RentCar-Frontend
role: Desarrollo full stack
status: Demo en vivo
---

## El proyecto

RentCar es una plataforma para alquilar vehículos de particulares por días. Los **propietarios** publican sus coches,
motos o furgonetas y marcan qué días están libres; los **clientes** eligen un día, envían la reserva y el propietario
la aprueba o la rechaza.

## De 2023 a 2026

RentCar nació en **2023** como proyecto del **Bootcamp Full Stack de The Bridge**, donde construí la primera versión
para practicar el stack MERN. En **2026** he vuelto a él para mejorarlo con lo que he aprendido desde entonces y
publicarlo online con una demo que cualquiera puede probar.

## Pruébalo

- **Demo:** [rent-car-frontend-green.vercel.app](https://rent-car-frontend-green.vercel.app)
- El catálogo se puede explorar sin cuenta. En la página de **Iniciar sesión** puedes entrar **con un clic** como
  cliente o como propietaria para probar las reservas, sin registrarte.
- El servidor está en un plan gratuito: **la primera carga puede tardar alrededor de un minuto** mientras se activa.
- **Código:** [frontend](https://github.com/AgustinEscalanteRojo/RentCar-Frontend) · [backend](https://github.com/AgustinEscalanteRojo/RentCar-Backend)

## Funcionalidades

- **Clientes:** búsqueda y filtros (tipo, combustible, cambio, estilo y día libre), ficha con galería y disponibilidad
  semanal, reservas que se pueden cancelar, valoraciones de 1 a 5, comentarios y favoritos.
- **Propietarios:** publicar, editar, ocultar y borrar vehículos con hasta 6 fotos (se reordenan arrastrando) y aprobar
  o rechazar reservas. Al aprobar una, las demás del mismo día se rechazan solas.
- **General:** registro e inicio de sesión con JWT, rutas protegidas por rol, animaciones con Motion, siluetas de carga,
  diseño responsive, modo claro y oscuro, y navegación accesible con teclado.

## Tecnologías

- **Frontend:** React 19, TypeScript, Vite, React Router y Motion, con CSS propio sin librerías de componentes.
- **Backend:** Node.js y Express, con una API REST con roles de cliente, propietario y administrador.
- **Base de datos:** MongoDB con Mongoose.
- **Seguridad:** autenticación con JWT y contraseñas cifradas con bcrypt.

## Qué aprendí

Diseñar una API completa con roles y permisos, modelar reglas de negocio reales (como rechazar automáticamente las
reservas que coinciden) y cuidar la experiencia de usuario en el frontend: animaciones, estados de carga,
accesibilidad y modo oscuro.
