
import { useRouter } from "next/router";
import Script from "next/script";
import { useEffect } from "react";


const Payment = () => {

    const router = useRouter();
    const makePayment = async ()=>{
        const val = {
            id:router.query?.id,
        }
        const {data} = await axios.post('/api/razorpay',{id:params?.id});
        console.log(data);
        const options = {
            key : process.env.RAZORPAY_KEY,
            name:"Deepraj",
            currency:data.currency,
            amount:data.amount,
            order_id:data.id,
            description:"Thank your",
            handler:function(response){},
            prefill:{
                name:"Deepraj",
                email:"deepraj@gmail.com",
                contact:7879277359,
            },
        };
        const paymentObj = new window.Razorpay(options);
        paymentObj.open();
    };
    useEffect(()=>{
        makePayment();
    },[])
  return (
    <>
    
    <Script src="http://checkout.razorpay.com/v1/checkout.js"/>
    </>
  )
}

export default Payment
