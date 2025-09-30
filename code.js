nums = [1, 2, 3, 1]

target = 3

let getAns = (tar) => {
    hashMap = {}
    let i = 0
    while (i < nums.length) {
        if (nums[i] in hashMap && i - hashMap[nums[i]] <= target) {
            return true;
        }
        else {
            hashMap[nums[i]] = i
        }
        i++
    }
    return false

}

console.log(getAns(target));