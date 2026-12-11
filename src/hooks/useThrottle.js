// throttle in js 
// 1.) flag based throttle

// function startEvent(query){
//     console.log("Searching... ", query);
// }

// function throttle(fun, delay){
//     let shouldWait = false;
//     return function (...args){
//         if(shouldWait) return;
//         fun(...args);
//         shouldWait = true;
//         setTimeout(() => {
//             shouldWait = false;
//         }, delay);
//     }
// }

// const thread = throttle(startEvent, 1000);
// thread("react");



// 2.) time stamp based throttle

function startEvent(query){
    console.log("Searching... ", query);
}

function throttle(fun, delay){
    let lastExecuted = 0;
    return function (...args){
        let now = Date.now();
        if(now - lastExecuted >= delay) {
            fun(...args);
            lastExecuted = now;
        };
    }
}

const thread = throttle(startEvent, 1000);
thread("react");