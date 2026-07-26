const path = require("node:path");
const fs = require("node:fs");
const { EventEmitter } = require("node:events");
const os = require("node:os");
// //Q1
// const path=require("node:path");
// function currentPath(){
//     console.log({currentFilePath:__dirname});
//     console.log({currentFileDirectory:__filename});

// }
// currentPath()
// =================================================================

//Q2:
// const path=require("node:path");
// function getFileName(filePath){
//  return path.basename(filePath);

// }

// const filePath= path.resolve(__filename)
// console.log(getFileName(filePath));
//============================================================
//Q3
//  function buildsPath(input){
//  return path.format(input)
//  }

//   let pathObj ={ dir:"/folder", name:"app", ext:".js"}
//   console.log(buildsPath(pathObj));
//   ==========================================================
// //Q4
// function getExtName(filePath) {
//     return path.extname(filePath);
// }
// const filePath= path.resolve(__filename);
// console.log( getExtName(filePath)
// );
// =================================================
//Q5
// function parsePath(filePath) {
//     const finRes = path.parse(filePath);
//     console.log(finRes);

//     return{
//       name: finRes.name,
//       Ext: finRes.ext
//     }
// }
// console.log(parsePath(path.resolve(__filename)));
// ============================================================
//Q6
// function isAbsolutePath(filePath) {
//     return path.isAbsolute(filePath);
// }

// console.log(isAbsolutePath("./data.txt"));
// console.log(isAbsolutePath(path.resolve("./data.txt")));
// ===================================================================
//Q7
// function joinsMultipleSegments(...segments) {    
//     return path.join(...segments);
// }

// console.log(joinsMultipleSegments("src", "components", "App.js"));
// =========================================================================
//Q8
// function resolveRelativePath(filePath) {
//     return path.resolve(filePath);
// }

// console.log(resolveRelativePath("./data.txt"));
// ======================================================
//Q9
// function joinTwoPaths(path1, path2) {
//     return path.join(path1, path2);
// }

// console.log(joinTwoPaths("/folder1", "folder2/file.txt"));
// ==================================================================
//Q10
// function deleteFile(filePath) {
//     fs.unlink(filePath, (error) => {
//         if (error) {
//             console.log(error);
//             return;
//         }

//         console.log(`${path.basename(filePath)} is deleted.`);
//     });
// }

// deleteFile("./data222.txt");
//Q11
// function createFolder(folderName) {
//     fs.mkdirSync(folderName);
//     console.log( "Success" ,  folderName ,  "is created");
// }

// createFolder("newFolder");
// ========================================================================
//Q12
// const event = new EventEmitter();

// event.on("welcome", () => {
//     console.log("Welcome haleeeeeeeeeem 🤦");
// });

// event.emit("welcome");
// ==============================================================================
//Q13
// const event = new EventEmitter();

// event.on("login", (username) => {
//     console.log(`User logged in: ${username}`);
// });

// event.emit("login", "halim");
//==========================================================
//Q14
// function readFile(filePath) {
//     try {
//           const data = fs.readFileSync(filePath, "utf8" );
//     console.log(`The file content => "${data}"`);
//     } catch (error) {
//         console.log(error);

//     }

// }

// readFile("./data.txt");
// ============================================================================
//Q15
// function writeFile(filePath, content) {
//     fs.writeFile(filePath, content, { flag: "a" }, (error) =>  {
//         if (error) {
//             console.log(error.message);
//             return;
//         }

//         console.log("File saved successfully.");
//     });
// }

// writeFile("./async.txt", "Async save");
// fs.readFile("./async.txt" , "utf-8",(error,data)=>{
//     if(!error){
// console.log(data);

//     }
//     else{
// console.log(error);

//     }

// })
// =============================================================================
//Q16
// function checkExists(path) {
//     return fs.existsSync(path);
// }

// console.log(checkExists("./async.txt"));
// console.log(checkExists("./async.txt"));
// ================================================
//Q17
// function getInfo() {
//     return {
//         Platform: os.platform(),
//         Arch: os.arch(),
//     };
// }

// console.log(getInfo());
// ============================================
//Q18
// function readFileStream(filePath) {
//     const readStream = fs.createReadStream(filePath, "utf8");

//     readStream.on("data", (chunk) => {
//         console.log(chunk);
//     });
// }

// readFileStream("./data2.txt");
//================================================
//Q19
// function copyFile(source, destination) {
//     const readStream = fs.createReadStream(source, "utf8");
//     const writeStream = fs.createWriteStream(destination);

//     readStream.on("data", (chunk)=>{
// console.log(chunk);

//     } )
// readStream.pipe(writeStream)

// readStream.on("error", (err) => {
//     console.log(err.message);
// });

// writeStream.on("error", (err) => {
//     console.log(err.message);
// });

// writeStream.on("finish", () => {
//     console.log("File copied successfully.");
// });
// }
// copyFile("orignal.txt","./copy.txt")
// //=========================================================
//Q20
// function copyFile(source, destZip) {
//     const readStream = fs.createReadStream(source, "utf8");
//  const writeZIPStream= fs.createWriteStream(destZip);
//  const {createGzip}= require("node:zlib")
//  const zip =createGzip()


//     readStream.on("data", (chunk)=>{
// console.log(chunk);

//     } )
// readStream.pipe(zip).pipe(writeZIPStream)

// readStream.on("error", (err) => {
//     console.log(err.message);
// });
// writeZIPStream.on("error", (err) => {
//     console.log(err.message);
// });

// writeZIPStream.on("finish",()=>{
//         console.log("File ziped successfully.");

// })
// }
// copyFile("dest.txt","./destZip.txt")
//===========================================================================
// Part 2 : QRUD
// const http = require("node:http");
// let port = 3000;

// function listen(port) {
//     httpServer.listen(port, () => {
//         console.log(`server is running in port :: ${port} `);

//     })
// }
// const httpServer = http.createServer((req, res) => {
//     const { url, method } = req;
//     if (url === "/user" && method === "POST") {
//         console.log(url);

//         let body = "";
//         req.on("data", (chunk) => {
//             body += chunk;



//         });
//         req.on("end", () => {

//             console.log(JSON.parse(body));
//             const newUser = JSON.parse(body);
//             fs.readFile("./CRUD/users.json", "utf-8", (err, data) => {
//                 if (err) {
//                     res.end("Error reading file");
//                     return;
//                 }
//                 let users = JSON.parse(data);
//                 const userExist = users.find((user) => user.email === newUser.email);
//                 if (userExist) {
//                     res.end("Email already exists");
//                     return;
//                 }
//                 users.push(newUser);
//                 fs.writeFile("./CRUD/users.json", JSON.stringify(users), (err) => {
//                     if (err) {
//                         res.end("Error writing file");
//                         return;
//                     }

//                     res.end("User added successfully");
//                 });


//             });

//         });


//     }
//     if (url.startsWith("/user/") && method === "PATCH") {
//         const id = Number(url.split("/")[2]);
//         let body = "";
//         let isUpdated = false;
//         req.on("data", (chunk) => {
//             body += chunk;
//         });
//         req.on("end", () => {

//             const updatedData = JSON.parse(body);
//             fs.readFile("./CRUD/users.json", "utf-8", (err, data) => {

//                 if (err) {
//                     res.end("Error reading file");
//                     return;
//                 }

//                 let users = JSON.parse(data);
//                 const user = users.find((user) => user.id === id);
//                 if (!user) {
//                     res.end("User not found");
//                     return;

//                 }
//                 if (updatedData.name && updatedData.name !== user.name) {
//                     user.name = updatedData.name;
//                     isUpdated = true;
//                 }
//                 if (updatedData.age && updatedData.age !== user.age) {
//                     user.age = updatedData.age;
//                     isUpdated = true;
//                 }

//                 if (updatedData.email && updatedData.email !== user.email) {
//                     user.email = updatedData.email;
//                     isUpdated = true;
//                 }
//                 fs.writeFile("./CRUD/users.json", JSON.stringify(users), (err) => {

//                     if (err) {
//                         res.end("Error writing file");
//                         return;
//                     }
//                     if (!isUpdated) {
//                         res.end("No changes detected");
//                         return;
//                     }
//                     res.end("User updated successfully");
//                 });


//             });
//         });
//     }

//      if (url.startsWith("/user/") && method === "DELETE") {
//         const id = Number(url.split("/")[2]);
// fs.readFile("./CRUD/users.json", "utf-8", (err, data) => {
//     if (err) {
//     res.end("Error reading file");
//     return;
// }
// let users = JSON.parse(data);

// const user = users.find((user) => user.id === id);

// if (!user) {
//     res.end("User not found");
//     return;
// }
// const newUsers = users.filter((user) => user.id !== id);

// fs.writeFile("./CRUD/users.json", JSON.stringify(newUsers), (err) => {
// if (err) {
//     res.end("Error writing file");
//     return;
// }
// res.end("User deleted successfully");
// });
// });


// }
// if (url === "/user" && method === "GET") {
// fs.readFile("./CRUD/users.json", "utf-8", (err, data) => {


// if (err) {
//                 res.writeHead(500);

//     res.end("Error reading file");
//     return;
// }
// const users = JSON.parse(data);

//     res.writeHead(200, {
//     "Content-Type": "application/json"
// });
// res.end(JSON.stringify(users));

// });

// }

// if (url.startsWith("/user/") && method === "GET") {
// const id = Number(url.split("/")[2]);
// fs.readFile("./CRUD/users.json","utf-8",(err,data)=>{
//     if(err){
//             res.writeHead(500);
//             res.end("Error reading file");
//             return;
//         }
// const users = JSON.parse(data);
// const user = users.find(user => user.id === id);

// if (!user) {
//     res.writeHead(404);
//     res.end("User not found");
//     return;
// }
// res.writeHead(200,{
//     "Content-Type":"application/json"
// });

// res.end(JSON.stringify(user));
// });
// }
// });









   




// listen(port)
// httpServer.on("error", (error) => {
//     if (error.code == "EADDRINUSE") {
//         ++port
//         listen(port)
//     }
// })
