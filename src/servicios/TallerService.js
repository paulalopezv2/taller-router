// TallerService.js
class TallerService {
  constructor() {
    this.vehiculos = [];
  }

  registrarVehiculo(placa, marca, modelo, dueño) {
    const nuevoVehiculo = {
      id: crypto.randomUUID(),
      placa: placa,
      marca: marca,
      modelo: modelo,
      dueño: dueño,
      historialReparaciones: []
    };
    this.vehiculos.push(nuevoVehiculo);
    return nuevoVehiculo;
  }

  agregarReparacion(vehiculoId, mecanico, descripcion, costo) {
    const vehiculo = this.vehiculos.find(v => v.id === vehiculoId);
    if (vehiculo) {
      const nuevaEntrada = {
        idReparacion: crypto.randomUUID(),
        mecanico: mecanico,
        descripcion: descripcion,
        costo: costo,
        fecha: new Date().toLocaleDateString()
      };
      vehiculo.historialReparaciones.push(nuevaEntrada);
      return nuevaEntrada;
    }
    return null;
  }

  obtenerTodos() {
    return this.vehiculos;
  }

  obtenerHistorial(vehiculoId) {
    const vehiculo = this.vehiculos.find(v => v.id === vehiculoId);
    return vehiculo ? vehiculo.historialReparaciones : "Vehículo no encontrado";
  }


}

export const taller = new TallerService();
