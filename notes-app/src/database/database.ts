// import type {Note} from '../types.ts'
// // 2
// export function openDB():Promise<IDBDatabase> {
//   return new Promise((resolve,reject)=>{
//     const request: IDBOpenDBRequest= window.indexedDB.open("AppDatabase", 1);
//     request.onupgradeneeded = (event: IDBVersionChangeEvent) => {
//       // Save the IDBDatabase interface
//         const db = (event.target as IDBOpenDBRequest).result;

//       // Create an objectStore for this database
//       if (!db.objectStoreNames.contains("users")) {
//         const objectStore = db.createObjectStore("notes", { keyPath: "id" });
//         objectStore.createIndex("title", "name", { unique: false });
//         objectStore.createIndex("email", "email", { unique: true });
//       }

//     };
//     request.onerror = (event) => {
//       console.error("Why didn't you allow my web app to use IndexedDB?!");
//       reject(request.error);
//     };
//     request.onsuccess = (event) => {
//       const db = (event.target as IDBOpenDBRequest).result;
//       resolve(db);
//     };
//   });
  
  
// }

// export async function addDBNote(note:Note){
//   const db = await openDB();
//   const transaction = db.transaction(["notes"], "readwrite");
  
//   transaction.oncomplete = (event) => {
//     console.log("All done!");
//   };
//   const store = transaction.objectStore("notes")

//   return new Promise((resolve,reject)=>{
//     const request = store.add(note);
//     request.onsuccess = (event) => {
//      resolve((event.target as IDBRequest).result);
//     };
//     request.onerror = () =>{
//       reject(request.error)
//     }
//   })
// }

// export async function getAllDBNotes(): Promise<Note[]>{
//   const notes = [];
//    const db = await openDB();
//   const transaction = db.transaction(["notes"], "readwrite");
  
//   transaction.oncomplete = (event) => {
//     console.log("All done!");
//   };
//   const store = transaction.objectStore("notes");
//   return new Promise((resolve,reject)=>{
//     const request = store.getAll();

//     request.onsuccess = () =>{
//       resolve(request.result as Note[]);
//     };
//     request.onerror = ()=>{
//       reject(request.error);
//     };
//   })
// }
  
// export async function editDBNote(id: string, newContent:string){
//    const db = await openDB();
//   const transaction = db.transaction(["notes"], "readwrite");
  
//   transaction.oncomplete = (event) => {
//     console.log("All done!");
//   };
//   const store = transaction.objectStore("notes");
//   return new Promise((resolve,reject)=>{
//     const request = store.get(id);
    
//     request.onsuccess = (event) => {
//       const note = (event.target as IDBRequest).result;
//       if(!note){
//         return;
//       }
//       note.content = newContent;
//       const requestUpdate = store.put(note)
//       // resolve((event.target as IDBRequest).result);
//       request.onsuccess = () =>{
//         resolve(requestUpdate.result);
//       };
//       request.onerror = ()=>{
//         reject(requestUpdate.error);
//       };
//     };
//     request.onerror = () =>{
//       reject(request.error)
//     }
//   })
// }

// export async function removeDBNote(id: string){
//   const db = await openDB();
//   const transaction = db.transaction(["notes"], "readwrite");
//   Outlet
//   transaction.oncomplete = (event) => {
//     console.log("All done!");
//   };
//   const store = transaction.objectStore("notes");

//   return new Promise<void>((resolve,reject)=>{
//     const request = store.delete(id);
//     request.onsuccess = (event) => {
//      resolve();
//     };
//     request.onerror = () =>{
//       reject(request.error)
//     }
//   })
// }
