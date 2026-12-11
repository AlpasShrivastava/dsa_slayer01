let arr = [25,56,5,85,96,66,99];
function SortArr() {
for (let i=0;i<arr.length;i++){
  for(let j=0;j<arr.length-1;j++){
   if(arr[j]>arr[j+1]){
    arr[j] = arr[+1];
    arr[j+1] = arr[i];
    }
  }
}
  return arr;
}
console.log(SortArr());