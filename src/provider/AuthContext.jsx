import { createContext } from "react";

export const AuthContext = createContext(null);

// import { createContext, useEffect, useState } from "react";
// import {
//   getAuth,
//   signInWithEmailAndPassword,
//   signInWithPopup,
//   GoogleAuthProvider,
//   onAuthStateChanged,
//   signOut,
//   createUserWithEmailAndPassword,
//   updateProfile,
// } from "firebase/auth";
// import { initializeApp } from "firebase/app";

// const firebaseConfig = {
//   apiKey: "AIzaSyDG5WFfAfuD_EjHMxxVprtJ6Dz6dvqYMyw",
//   authDomain: "house-48b55.firebaseapp.com",
//   projectId: "house-48b55",
//   storageBucket: "house-48b55.firebasestorage.app",
//   messagingSenderId: "118580147922",
//   appId: "1:118580147922:web:67e1c94fb1522d8529df0b",
//   measurementId: "G-N4RTS3JG64",
// };

// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);
// const googleProvider = new GoogleAuthProvider();

// export const AuthContext = createContext();

// const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // --- Register with email/password
//   const registerUser = (email, password, name, photoUrl) => {
//     setLoading(true);
//     return createUserWithEmailAndPassword(auth, email, password).then(
//       (result) => {
//         updateProfile(result.user, {
//           displayName: name,
//           photoURL: photoUrl,
//         });
//         return result.user;
//       }
//     );
//   };

//   // --- Login with email/password
//   const loginUser = (email, password) => {
//     setLoading(true);
//     return signInWithEmailAndPassword(auth, email, password);
//   };

//   // --- Login with Google
//   const googleLogin = () => {
//     setLoading(true);
//     return signInWithPopup(auth, googleProvider);
//   };

//   // --- Logout
//   const logoutUser = () => {
//     setLoading(true);
//     return signOut(auth);
//   };

//   // --- Watch for auth state changes
//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//       setLoading(false);
//     });
//     return () => unsubscribe();
//   }, []);

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         loading,
//         registerUser,
//         loginUser,
//         googleLogin,
//         logoutUser,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export default AuthProvider;
