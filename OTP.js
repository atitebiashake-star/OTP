const otp_get = function (){
    let otp =""
    for (let i=0; i< 4 ; i++){
        let num = Math.trunc(Math.random()*10)
         otp+= num
    }
    console.log(otp)

}
otp_get()





