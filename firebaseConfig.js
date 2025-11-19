
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyAMYGXRRELOy_AwbvkRLJ6kMLv3RVkDBK4",
  authDomain: "lista-de-tareas-d4b1a.firebaseapp.com",
  databaseURL: "https://lista-de-tareas-d4b1a-default-rtdb.firebaseio.com",
  projectId: "lista-de-tareas-d4b1a",
  storageBucket: "lista-de-tareas-d4b1a.appspot.com",
  messagingSenderId: "661712116162",
  appId: "1:661712116162:android:afd2d968ae281f49c81e5b"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database };
