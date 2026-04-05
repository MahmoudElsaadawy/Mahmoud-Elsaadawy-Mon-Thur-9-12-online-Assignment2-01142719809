var findKthPositive = function(arr, k) {
    const missingNums = []
    let i = 1
    while(missingNums.length < k){
      if(!arr.includes(i)){
        missingNums.push(i)
      }
      i++
    }
    return missingNums[k-1]
};