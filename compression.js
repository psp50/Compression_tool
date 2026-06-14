import fs from 'fs';

import zlib from 'zlib';

const inputfile = 'input.txt';
const outputfile = 'output.txt.gz';

const readableStream = fs.createReadStream(inputfile);
const writeableStream = fs.createWriteStream(outputfile);

const gzipStream = zlib.createGzip();

readableStream
.pipe(gzipStream)
.pipe(writeableStream)
.on('finish', () => console.log(`File sucessfully compressed and saved as ${outputfile}`))
.on('error', (err) => console.error("Error: ",err.message))