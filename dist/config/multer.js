import crypto from 'crypto';
import multer from 'multer';
import { extname, resolve } from 'node:path';
import { mkdirSync } from 'node:fs';
export default {
    upload(folder) {
        const destination = resolve(folder);
        mkdirSync(destination, { recursive: true });
        return {
            storage: multer.diskStorage({
                destination,
                filename: (request, file, callback) => {
                    const fileHash = crypto.randomBytes(16).toString('hex');
                    const fileName = `${fileHash}-${file.originalname}`;
                    return callback(null, fileName);
                }
            })
        };
    }
};
//# sourceMappingURL=multer.js.map