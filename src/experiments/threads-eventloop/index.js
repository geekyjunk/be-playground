const os = require('os');
const crypto = require('crypto');
const fs = require('fs');   
const path = require('path');

/** fs, crypto, zlib are CPU intensive tasks, hence uses threads to speed up the process
 * UV_THREADPOOL_SIZE is the number of threads to use for CPU intensive tasks. By default it is 4.
 * The maximum number of threads is the number of cores in the machine.(os.availableParallelism())
 * When all threads are busy, the new tasks are queued and executed when a thread is free.
 * 
 */
process.env.UV_THREADPOOL_SIZE = os.availableParallelism()

const start = Date.now();

for (let i = 0; i < 5; i++) {
    crypto.pbkdf2(`password ${i}`, 'salt', 100000, 64, 'sha512', (err, derivedKey) => {
        if (err) throw err;
        console.log(Date.now() - start + "ms", `Password ${i}`);
    });
}


/**
 * The first read loads sample.txt from disk. The OS then keeps the file's contents in RAM
 * (page cache), so later runs read it from memory and are faster. The cache is cleared on
 * reboot, or when the OS needs the memory for something else.
 */

fs.readFile(path.join(__dirname, '..', 'assets', 'sample.txt'), (err, data) => {
    if (err) throw err;
    console.log(Date.now() - start + "ms", "File read");
});

