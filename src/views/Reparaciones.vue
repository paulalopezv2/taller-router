<script setup>
import { computed, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { taller } from "../servicios/TallerService";

// el id viene por props gracias a props:true en router
const props = defineProps(["id"]);
const router = useRouter();

// obtener el vehículo usando el id
const vehiculo = computed(() => {
  return taller.obtenerTodos().find(v => v.id === props.id);
});

// historial (si tu servicio tiene obtenerHistorial, también sirve)
const historial = ref(vehiculo.value ? vehiculo.value.historialReparaciones : []);

const form = reactive({
  mecanico: "",
  descripcion: "",
  costo: "",
});

const agregar = () => {
  if (!vehiculo.value) return;

  if (!form.mecanico || !form.descripcion || !form.costo) {
    alert("Completa mecánico, descripción y costo 🙂");
    return;
  }

  // agrega reparación al servicio
  taller.agregarReparacion(vehiculo.value.id, form.mecanico, form.descripcion, Number(form.costo));

  // refrescar historial en pantalla (sin recargar)
  historial.value = vehiculo.value.historialReparaciones;

  // limpiar
  form.mecanico = "";
  form.descripcion = "";
  form.costo = "";
};

const volver = () => {
  router.push({ name: "inventario" });
};
</script>

<template>
  <div>
    <h3>Hoja de Reparaciones</h3>

    <div v-if="!vehiculo">
      <p>No se encontró el vehículo con id: <b>{{ id }}</b></p>
      <button @click="volver">Volver</button>
    </div>

    <div v-else>
      <!-- Ficha Técnica -->
      <div style="border: 1px solid #ddd; padding: 12px; margin-bottom: 14px;">
        <h4>Ficha Técnica</h4>
        <p><b>Placa:</b> {{ vehiculo.placa }}</p>
        <p><b>Marca:</b> {{ vehiculo.marca }}</p>
        <p><b>Modelo:</b> {{ vehiculo.modelo }}</p>
        <p><b>Dueño:</b> {{ vehiculo.dueño }}</p>
        <button @click="volver">← Volver</button>
      </div>

      <!-- Historial -->
      <h4>Historial de Reparaciones</h4>

      <p v-if="historial.length === 0">Este vehículo no tiene reparaciones registradas.</p>

      <ul v-else>
        <li v-for="r in historial" :key="r.idReparacion">
          <b>{{ r.mecanico }}</b> — {{ r.descripcion }} —
          ${{ r.costo }} — ({{ r.fecha }})
        </li>
      </ul>

      <!-- Nueva reparación -->
      <h4 style="margin-top: 16px;">Registrar nueva reparación</h4>

      <div style="max-width: 520px; display: grid; gap: 10px;">
        <input v-model="form.mecanico" placeholder="Mecánico" />
        <input v-model="form.descripcion" placeholder="Descripción" />
        <input v-model="form.costo" placeholder="Costo" type="number" />

        <button @click="agregar">Guardar Reparación</button>
      </div>
    </div>
  </div>
</template>