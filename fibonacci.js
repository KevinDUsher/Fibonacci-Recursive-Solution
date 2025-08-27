

function fibonacc(number){
    if(number == 0){
        return [];
    }
    if(number == 1){
        return 0;
    }
    if(number == 2){
        let array = [];
        array.push(fibonacc(number - 1));
        array.push(1);
        return array;
    }
    let array = fibonacc(number-1);
    let current = array[array.length-2] + array[array.length - 1];
    array.push(current);
    return array;
}

console.log(fibonacc(8));