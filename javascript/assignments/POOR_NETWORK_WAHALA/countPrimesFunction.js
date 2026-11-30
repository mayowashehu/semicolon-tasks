const countPrimes = (upperLimit) =>{
    let primeCount = 0;
    let flag = true;

    if (upperLimit <= 2){
        return 0;
    }

    for (let candidate = 2; candidate < upperLimit; candidate++) {
        flag = true;
        let divisor = 2;
        while (divisor < candidate) {
            if (candidate % divisor === 0) {
                flag = false;
            }
            divisor++;
        }

        if (flag === true){
            primeCount++;
        }
    }
    return primeCount;
}