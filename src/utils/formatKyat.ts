export function formatKyat(kyat:number){
    const absoluteKyat = kyat < 0 ? Math.abs(kyat) : kyat;
    const stringKyat = String(absoluteKyat).split('');
    const reversedKyat = stringKyat.reverse();

    const result = []

    for(let i = 0 ; i < reversedKyat.length ; i++){
        if(i > 0 && i %3 ===0){
           result.push(',')
        }
        result.push(reversedKyat[i]);
    }

    const reversedBack = result.reverse();
    return reversedBack.join('') + ' Ks'

}