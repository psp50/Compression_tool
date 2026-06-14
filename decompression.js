import fs from 'fs';

import zlib from 'zlib';

const compressedFile = 'output.txt.gz';
const decompressedFile = 'myinput.txt';

const readableStream = fs.createReadStream(compressedFile);
const writeableStream = fs.createWriteStream(decompressedFile);

const unzip = zlib.createGunzip();

readableStream
.pipe(unzip)
.pipe(writeableStream)
.on('finish',() => console.log("Decompressed Succesfully"))
.on('error', (err) => console.error("Decompression failed"));