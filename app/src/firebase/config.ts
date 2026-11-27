import { getDatabase } from 'firebase/database'
import { initializeApp } from 'firebase/app'

const firebaseConfig = {
  apiKey: 'AIzaSyD3-KWjqhDdcYdYIsjJO1sADD9FdyFz7dA',
  authDomain: 'dashboard-vgsales.firebaseapp.com',
  databaseURL: 'https://dashboard-vgsales-default-rtdb.firebaseio.com',
  projectId: 'dashboard-vgsales',
  storageBucket: 'dashboard-vgsales.firebasestorage.app',
  messagingSenderId: '831396925906',
  appId: '1:831396925906:web:0bd570923cf8b6f1adf80b',
}

const app = initializeApp(firebaseConfig)

export const db = getDatabase(app)
