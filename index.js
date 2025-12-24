function calculateTimeDifference(targetDate){
    const currentDate = new Date()
    const futureDate = new Date(targetDate)

    if(isNaN(futureDate.getTime()))  {
        throw new Error("invalid date format")
    }

    if(futureDate <= currentDate){
        return { error: "The date provided is in the past"}
    }

    const diffInMillis = futureDate - currentDate
    const diffInMinutes = Math.floor(diffInMillis / (1000 * 60))

    const days = Math.floor(diffInMillis / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffInMillis / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diffInMillis / (1000 * 60)) % 60);


    return {
        days,
        hours,
        minutes,
    }
}

module.exports = {calculateTimeDifference}