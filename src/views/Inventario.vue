<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { taller } from "../servicios/TallerService";

const router = useRouter();

const vehiculos = ref(taller.obtenerTodos());

const verReparaciones = (id) => {
  router.push({ name: "reparaciones", params: { id } });
};
</script>

<template>
  <div>
    <h3>Inventario</h3>

    <p v-if="vehiculos.length === 0">No hay vehículos registrados aún.</p>

    <table v-else border="1" cellpadding="8" style="border-collapse: collapse; width: 100%;">
      <thead>
        <tr>
          <th>#</th>
          <th>Placa</th>
          <th>Marca</th>
          <th>Modelo</th>
          <th>Dueño</th>
          <th></th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(v, index) in vehiculos" :key="v.id">
          <td>{{ index + 1 }}</td>
          <td>{{ v.placa }}</td>
          <td>{{ v.marca }}</td>
          <td>{{ v.modelo }}</td>
          <td>{{ v.dueño }}</td>
          <td>
            <button @click="verReparaciones(v.id)">Ver Reparaciones</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>