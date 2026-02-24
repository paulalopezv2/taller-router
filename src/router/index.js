import { createRouter, createWebHistory } from "vue-router";

import Inventario from "../views/Inventario.vue";
import NuevoIngreso from "../views/NuevoIngreso.vue";
import Reparaciones from "../views/Reparaciones.vue";

const routes = [
  { path: "/", redirect: "/inventario" },

  { path: "/inventario", name: "inventario", component: Inventario },
  { path: "/nuevo-ingreso", name: "nuevoIngreso", component: NuevoIngreso },

  // ruta dinámica
  {
    path: "/vehiculo/:id",
    name: "reparaciones",
    component: Reparaciones,
    props: true, // pasa id como prop
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;