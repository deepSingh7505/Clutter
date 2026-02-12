import { log } from "console"
import fs from "fs/promises"
import path from "path"
const folderPath = "C:\\Codes\\Project\\Clutter\\Files"
let files = await fs.readdir(folderPath)
const ext = []
async function clutter() {
    for (const file of files) {
        if(path.extname(file).slice(1)=="js" || path.extname(file).slice(1)=="json") {
            log("connot do for js and json files ")
        }
        else if(ext.includes(path.extname(file).slice(1)))  //cheak for new type of file or not if file exist then add 
            {
            await fs.rename(`${folderPath}\\${file}`, `${folderPath}\\${path.extname(file).slice(1)}\\${file}`)
        }
        
        else { // add ext type to folder so that dont create more folder and then create a folder of extention name and then add file to its type of extention folder 
            ext.push(`${path.extname(file).slice(1)}`);
            await  fs.mkdir(`${folderPath}\\${path.extname(file).slice(1)}`,{recursive :true})
            await fs.rename(`${folderPath}\\${file}`, `${folderPath}\\${path.extname(file).slice(1)}\\${file}`)
        }
    }
}
clutter()