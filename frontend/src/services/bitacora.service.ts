import { api } from "./api";

export interface Bitacora {
  id_bitacora: number;
  id_usuario: number;
  usuario: string;
  correo: string;
  accion: string;
  fecha: string;
}

export const bitacoraService = {

  obtenerTodas(): Promise<Bitacora[]> {
    return api.get<Bitacora[]>("/bitacora");
  },

  obtenerPorUsuario(id_usuario: number): Promise<Bitacora[]> {
    return api.get<Bitacora[]>(`/bitacora/usuario/${id_usuario}`);
  },

  registrar(id_usuario: number, accion: string) {
    return api.post("/bitacora", {
      id_usuario,
      accion,
    });
  }

};