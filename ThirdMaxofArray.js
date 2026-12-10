let arr = [25,56,5,85,96,66,99];

let maxVal = -Infinity;
let Secondmax = -Infinity;
let ThirdMax = -Infinity;

for(let i=0;i<arr.length;i++){
  if(arr[i]>maxVal){
    ThirdMax = Secondmax;
    Secondmax = maxVal;
    maxVal = arr[i];
  }else if(arr[i] > Secondmax && arr[i] < maxVal ){
    Secondmax = arr[i];
  }else if(arr[i] > ThirdMax && arr[i] < Secondmax){
    ThirdMax = arr[i];
  }
}
  console.log(maxVal);
  console.log(Secondmax);
  console.log(ThirdMax);