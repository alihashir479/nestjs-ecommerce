import { diskStorage } from "multer"
import * as path from 'path'

export function uploadFileToDiskStorage(type: 'products' | 'users') {
    console.log('called!!2')
    console.log(path.join(__dirname, '..', '..', 'uploads', type))
    return diskStorage({
        destination: path.join(__dirname, '..', '..', 'uploads', type),
        filename: (req, file, cb) => {
        const uniqueSuffix = Date.now()
        cb(null, file.originalname + '-' + uniqueSuffix)
        }
    })
}