const fs=require('fs');
// ++++++++++++++++++++++++++++++++++++++crete file++++++++++++++++++++++++++++++++++++++++++
// fs.writeFile(file-path,content)
// fs.writeFileSync("Files/myfile.txt","This content go in myfile using fs.writefile"); 
// //this will create a file inside Files folder with conent as second argument
// fs.writeFileSync("Files/myfile2.txt","This content go in myfile using fs.writefile");

// +++++++++++++++++++++++++++++++++++++++++delete file+++++++++++++++++++++++++++++++++++++++++++
// fs.unlinkSync("Files/myfile2.txt");

// +++++++++++++++++++++++++++++++++++++++++++read file+++++++++++++++++++++++++++++++++++++++++
// const data=fs.readFileSync("Files/myfile.txt", "utf-8");
// console.log('Data of myfile -> ',data)

const operations= process.argv[2];
//using prcess we can take datadynamically in cmd as array.
//like if we write as -> node FS_CRUDE.js write myfile3 "This is dynamically created";
//it will create a file named as myfile3 inside content "This is dynamically created";
if(operations=='write'){
    const filename= process.argv[3];
    const filecontent=process.argv[4];
    const fullpath= "Files/"+filename+".txt";
    fs.writeFileSync(fullpath,filecontent);
}
else if(operations == 'read'){
    const filename= process.argv[3];
    const fullpath= "Files/"+filename+".txt";
    const data= fs.readFileSync(fullpath,"utf-8");
    console.log("This is the data inside the file ->", data);
}
else if(operations == 'delete'){
    const filename= process.argv[3];
    const fullpath= "Files/"+filename+".txt";
    const isDeleted=fs.unlinkSync(fullpath);
    if(isDeleted){
        console.log("Deletion Done !!");
    }
}
else if(operations == 'update'){
    const filename= process.argv[3];
    const filecontent=process.argv[4];
    const fullpath= "Files/"+filename+".txt";
    fs.appendFileSync(fullpath,filecontent);
    // console.log("This is the data inside the file ->", data);
}
