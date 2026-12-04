
const { parentPort, workerData } = require("worker_threads");
let count=0;
for (let i=0;i<workerData.limit;i++){
    count++;
}
parentPort.postMessage(count)
