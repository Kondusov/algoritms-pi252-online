function napolnimRukzak(rukzak = [], obiem, predmets){
    if(rukzak.length != 0){
        let summ = 0;
        for(i=0; i < rukzak.length; i++){
            summ+= rukzak[i];
        }
        obiem -= summ; 
    }
    predmets = predmets.sort((a, b) => (b-a)); // [8,8,3,2]
    for(i =0; i<predmets.length; i++){
        if(obiem >= predmets[i]){
            rukzak.push(predmets[i]);
            obiem -= predmets[i];
        }
        else{
            if(obiem == 0) return rukzak;
        }
    }
    return `Наполнен предметами: ${rukzak} , осталось места ${obiem}`;

}

let rukzak_obiem = 20;
let predmets = [3,8,2,8];
console.log(napolnimRukzak(undefined, rukzak_obiem, predmets));
console.log(napolnimRukzak([5,4], rukzak_obiem, predmets));