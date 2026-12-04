const path = require("path");
const { Worker } = require("worker_threads");

function runWorker(n){
    return new Promise((resolve,reject)=>{
        const worker = new Worker(path.join(__dirname,"worker.js"),{
            workerData:{
                limit:n
            }
        })
        worker.once("message",resolve)
        worker.once('error',reject);
    })
}

console.log("Start");

/** This is blocking and is heavy JS, so we can offload it to worker thread */
// for (let i=0;i<1e9;i++){
//     count++;
// }
// for (let i=0;i<1e9;i++){
//     count++;
// }
// for (let i=0;i<1e9;i++){
//     count++;
// }
// for (let i=0;i<1e9;i++){
//     count++;
// }
// for (let i=0;i<1e9;i++){
//     count++;
// }
// for (let i=0;i<1e9;i++){
//     count++;
// }
(async () => {
    const result = await runWorker(6e9);
    console.log(result);
  })();

console.log("End")