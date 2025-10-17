function secondLargest(a){
    let firstLargest = -Infinity;
    let secondLargest = -Infinity;
    for(let i=0;i<a.length;i++){
        if(a[i] > firstLargest){
            secondLargest = firstLargest;
            firstLargest = a[i]
        }else if(a[i] !== firstLargest && a[i] > secondLargest){
            secondLargest = a[i]
        }
    }
    if(secondLargest === -Infinity){
        return "There is no second Number in this array "
    }else return secondLargest
}

const arr = [1,5,4,8,7,9,22,11,4,66,66,31,10,30]
console.log(secondLargest(arr))