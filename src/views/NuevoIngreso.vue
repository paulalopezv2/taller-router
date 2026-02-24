<script setup>
import { reactive } from "vue";
import { useRouter } from "vue-router";
import { taller } from "../servicios/TallerService";

const router = useRouter();

const form = reactive({
  placa: "",
  marca: "",
  modelo: "",
  dueño: "",
});

const guardar = () => {
  // validación básica (modo principiante)
  if (!form.placa || !form.marca || !form.modelo || !form.dueño) {
    alert("Completa todos los campos 🙂");
    return;
  }

  const nuevo = taller.registrarVehiculo(form.placa, form.marca, form.modelo, form.dueño);

  // redirigir a hoja de reparaciones del nuevo vehículo
  router.push({ name: "reparaciones", params: { id: nuevo.id } });
};
</script>

<template>
  <div>
    <h3>Nuevo Ingreso</h3>

    <div style="max-width: 420px; display: grid; gap: 10px;">
      <input v-model="form.placa" placeholder="Placa" />
      <input v-model="form.marca" placeholder="Marca" />
      <input v-model="form.modelo" placeholder="Modelo" />
      <input v-model="form.dueño" placeholder="Nombre del dueño" />

      <button @click="guardar">Registrar Vehículo</button>
    </div>
  </div>
</template>