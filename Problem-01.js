function totalFine( fare ) {
    if (typeof fare !== "number" || fare <= 0) {
        return "Invalid";   
    }
    else{
        const Fine = fare + (fare*20/100)+30;
        return Fine;
    }    
}