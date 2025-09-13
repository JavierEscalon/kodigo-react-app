// src/api/bootcamps.js
import { db } from "../firebase/config";
import { collection, getDocs } from "firebase/firestore";

/**
 * Obtiene todos los documentos de la colección "bootcamps".
 * @returns {Promise<Array>} Una promesa que se resuelve con un array de objetos de bootcamps.
 */
export const getBootcamps = async () => {
  try {
    const bootcampsCollection = collection(db, "bootcamps");
    const bootcampsSnapshot = await getDocs(bootcampsCollection);

    // Mapeamos los documentos para obtener un array de datos limpios
    const bootcampsList = bootcampsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    return bootcampsList;
  } catch (error) {
    console.error("Error al obtener los bootcamps:", error);
    throw error; // Re-lanzamos el error para que el componente lo maneje
  }
};