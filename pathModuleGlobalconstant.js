// this is my current file name->pathModuleGlobalconstant.js

const path = require('path');
// console.log( "this is path of file xyx.js ->",pathofFilename );
const filedetails = "CRUDwithFILE/Files/myfile.js"; //simple string for which we know the path of myfile.txt

const findExtensionOfAnyFile = path.extname(filedetails);
console.log( "this is extension  of file 'myfile' ->", findExtensionOfAnyFile );

const foldernameOfanyFile= path.dirname(filedetails);
console.log( "this is Folder name  of file 'myfile' ->", foldernameOfanyFile );

const exactfilename= path.basename(filedetails);
console.log( "this is File name  ->", exactfilename );
console.log( "isabsolute path  ->", path.isAbsolute(filedetails) );


const fullpathdetails= path.resolve("CRUDwithFILEsss/Filessss","myfile3.js");
console.log( "Complete details ->", fullpathdetails );
// -----------------------------------gobal constatnt---------------------------------------------------------------
console.log( "__dirname ->", __dirname );
console.log( "complete path of current file using :'__filename' ->", __filename );
