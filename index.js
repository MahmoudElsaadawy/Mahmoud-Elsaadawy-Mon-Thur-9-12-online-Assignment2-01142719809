const path = require("path");
const fs = require("fs");
const events = require("events");
const os = require("os");
const { EventEmitter } = require("stream");

// 1
function currentFilePath() {
  const dir = {
    File: __filename,
    Dir: __dirname,
  };
  console.log(dir);
}
currentFilePath();

// 2
function fileName() {
  const filePath = "/user/files/report.pdf";
  console.log(path.basename(filePath));
}
fileName();

// 3
function pathObject() {
  const pathObject = { dir: "/folder", name: "app", ext: ".js" };
  console.log(path.format(pathObject));
}
pathObject();

// 4
function fileExtention() {
  const extension = "/docs/readme.md";
  console.log(path.extname(extension));
}
fileExtention();

// 5
function givenPath() {
  const objectPath = "/home/app/main.js";
  console.log(path.parse(objectPath));
}
givenPath();

// 6
function isAbs() {
  const filePath2 = "/home/user/file.txt";
  console.log(path.isAbsolute(filePath2));
}
isAbs();

// 7
function multSeg() {
  console.log(path.join("src", "components", "App.js"));
}
multSeg();

// 8
function relToAbs() {
  const relPath = "./index.js";
  console.log(path.resolve(relPath));
}
relToAbs();

// 9
function joinPaths() {
  console.log(path.join("/folder1", "folder2/file.txt"));
}
joinPaths();

// 10
function delFileAsync() {
  const fileToDelete = "./remove.txt";
  fs.unlink(fileToDelete, (err) => {
    if (err) {
      console.log("error file not found");
    } else {
      console.log("file deleted");
    }
  });
}
delFileAsync();

// 11
function createFolderSync() {
  try {
    fs.mkdirSync("./test");
  } catch (error) {
    console.log("folder already exists");
  }
}
createFolderSync();

// 12
const emitter = new EventEmitter();
emitter.on("start", () => {
  console.log("Welcome event triggered!");
});
emitter.emit("start");

// 13
emitter.on("login", (name) => {
  console.log("User logged in:", name);
});
emitter.emit("login", "Mohamed");

// 14
try {
  console.log(fs.readFileSync("./text.txt", "utf-8"));
} catch (err) {
  console.log("error no file to read");
}

// 15
fs.writeFile("./async.txt", "Async save", (err) => {
  if (err) {
    console.log("cant write inside this file");
  } else {
    console.log("wrote in file successfully!");
  }
});

// 16
const fileToFind = "./test";
console.log(fs.existsSync(fileToFind));
if (fs.existsSync(fileToFind)) {
  console.log("file found");
} else {
  console.log("file not found");
}

// 17
function arc() {
  return { Platform: os.platform(), Arch: os.arch() };
}
console.log(arc());
