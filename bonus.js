var createCounter = function (init, calls) {
    let num = init
    return calls.map(call => {
        switch (call) {
            case 'increment':
                return ++num;
            case 'decrement':
                return --num;
            case 'reset':
                num = init;
                return init;
        }
    })
};

console.log(createCounter(5, ['increment', 'increment', 'reset', 'decrement']));

// note: i did not submit it on leetcode, i just wrote it here and check it with console.log