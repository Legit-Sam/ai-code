// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"
import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    doc,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    serverTimestamp,
  } from "firebase/firestore"
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
 apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
 authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
 projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
 storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
 messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
 appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
 measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

console.log(firebaseConfig)

const app = initializeApp(firebaseConfig)

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app)

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app)

// Project management functions
export const saveProject = async (
    userId: string,
    projectData: {
      name: string
      description: string
      framework: string
      code: string
      template?: string
    },
  ) => {
    try {
      const docRef = await addDoc(collection(db, "projects"), {
        ...projectData,
        userId,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        status: "active",
      })
      return docRef.id
    } catch (error) {
      console.error("Error saving project:", error)
      throw error
    }
  }
  
  export const getUserProjects = async (userId: string) => {
    try {
      const q = query(collection(db, "projects"), where("userId", "==", userId), orderBy("updatedAt", "desc"))
      const querySnapshot = await getDocs(q)
      return querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
    } catch (error) {
      console.error("Error fetching projects:", error)
      throw error
    }
  }
  
  export const updateProject = async (projectId: string, updates: any) => {
    try {
      const projectRef = doc(db, "projects", projectId)
      await updateDoc(projectRef, {
        ...updates,
        updatedAt: serverTimestamp(),
      })
    } catch (error) {
      console.error("Error updating project:", error)
      throw error
    }
  }
  
  export const deleteProject = async (projectId: string) => {
    try {
      await deleteDoc(doc(db, "projects", projectId))
    } catch (error) {
      console.error("Error deleting project:", error)
      throw error
    }
  }

export default app