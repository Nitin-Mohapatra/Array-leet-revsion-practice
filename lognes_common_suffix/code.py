arr = ["running","jogging","walking"]

suf = arr[0]
j = 0

for i in range(1,len(arr)):
    while not arr[i].endswith(suf[j:]):
        if j<len(suf):
            j+=1
        else : break
    if j >= len(suf):
        break
print(suf[j:])