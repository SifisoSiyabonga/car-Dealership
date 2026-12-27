import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase.js";

const productsRef = collection(db, "products");

// Each product comes back with its Firestore document id as `id`.
const withId = (snap) => ({ id: snap.id, ...snap.data() });

export async function getProducts() {
  const snap = await getDocs(query(productsRef, orderBy("createdAt", "desc")));
  return snap.docs.map(withId);
}

export async function getProduct(id) {
  const snap = await getDoc(doc(db, "products", id));
  return snap.exists() ? withId(snap) : null;
}

export async function createProduct(data) {
  const ref = await addDoc(productsRef, {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateProduct(id, data) {
  // Never write the id field back into the document itself.
  // eslint-disable-next-line no-unused-vars
  const { id: _ignored, createdAt, ...rest } = data;
  await updateDoc(doc(db, "products", id), { ...rest, updatedAt: serverTimestamp() });
}

export async function deleteProduct(id) {
  await deleteDoc(doc(db, "products", id));
}
