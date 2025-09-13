// src/api/auth.js

import {
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase/config";
import { signOut } from "firebase/auth";

/**
 * Registra un nuevo usuario en Firebase y actualiza su nombre de perfil.
 * @param {object} userData - Datos del usuario { name, email, password }
 * @returns {Promise<User>} - La promesa con el objeto del usuario creado.
 */
export const registerUserWithFirebase = async ({ name, email, password }) => {
  // Como la función es async, si algo aquí falla, el error se propaga 
  // automáticamente y será capturado en el componente del formulario.
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  // Actualiza el perfil del usuario para añadir su nombre.
  await updateProfile(user, {
    displayName: name
  });

  console.log("Usuario registrado y perfil actualizado:", user);
  return user;

};


/**
 * Inicia sesión de un usuario con su email y contraseña en Firebase.
 * @param {string} email - El correo del usuario.
 * @param {string} password - La contraseña del usuario.
 * @returns {Promise<User>} - La promesa con el objeto del usuario que inició sesión.
 */
export const loginWithFirebase = async ({ email, password }) => {
  // Usamos la función signInWithEmailAndPassword que nos provee Firebase
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
};

export const logout = () => {
  return signOut(auth);
};