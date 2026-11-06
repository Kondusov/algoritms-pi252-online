arr = ['hello', 'goodMonning', 'bye'];
arr = ['hello', 'goodMonning', [[56,8,2],2,3]];
console.log(arr[2][2]); // вернет 3
console.log(arr[2][0][1]); // вернет 8
arr[3] = 'Привет';
arr[arr.length] = 'Пока';
arr.push('все дома');
console.log(arr);
console.log(arr[0]);
arrObj = new Array(2,2);
arrObjSimple = [];
arrObjstring = new Array('2');
arrObjO = new Array(2);
console.log(arrObj);
console.log(arrObjstring);
console.log(arrObjO);

let str1 = 'ПРивет всем';
typeof(str1);

// Знать и вернуть символ в неправильном регистре, и попутно исправить на нижний.
function regulatorUpperCase(str){
    let arrR = [];
    let arr1 = str1.split('');
    for(i=1; i<arr1.length; i++){
        let char = arr1[i];
        if(char === char.toUpperCase() && char !== char.toLowerCase()){
            arrR.push(char);
            arr1[i] = arr1[i].toLocaleLowerCase();
        }
    }
    console.log(arrR);
    return resultStr = arr1.join('');
}
console.log(regulatorUpperCase(str1));