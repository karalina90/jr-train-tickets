import { useState } from 'react'
import RadioOption from '../RadioOption/RadioOption'
import CreditCardField from '../CreditCardField/CreditCardField'
import s from './PaymentForm.module.css'
import visaLogo from './media/visa_logo.png'
import mcLogo from './media/mc_logo.png'
import paypalLogo from './media/paypal_logo.png'
import bitcoinLogo from './media/bitcoin_logo.png'
import safeData from './media/safe_data.png'
import Button from '../Button/Button'
import CancelButton from '../CancelButton/CancelButton'



export default function PaymentForm() {

    const [ paymentMethod, setPaymentMethod ] = useState('card')



    return (
        <form className={s.paymentForm}>
            <div>
                <h3>Payment Method</h3>
                <p>Please enter your payment method</p>
            </div>

            <div className={s.payments}>
                <RadioOption 
                    name='payment' 
                    value='card' 
                    label='Credit Card' 
                    checked={paymentMethod === 'card'}
                    onChange={setPaymentMethod}
                    logoSrc={{ firstLogo: visaLogo, secondLogo: mcLogo }}
                    logoAlt={{ firstLogo: 'visa_logo', secondLogo: 'mc_logo' }}
                >
                    <CreditCardField />
                </RadioOption>
                
                <RadioOption 
                    name='payment' 
                    value='paypal' 
                    label='PayPal' 
                    checked={paymentMethod === 'paypal'}
                    onChange={setPaymentMethod}
                    logoSrc={{ firstLogo: paypalLogo }}
                    logoAlt={{ firstLogo: 'paypal_logo' }}
                >
                    <p>Your payment method is Paypal</p>
                </RadioOption>
                
                <RadioOption 
                    name='payment' 
                    value='bitcoin' 
                    label='Bitcoin' 
                    checked={paymentMethod === 'bitcoin'}
                    onChange={setPaymentMethod}
                    logoSrc={{ firstLogo: bitcoinLogo }}
                    logoAlt={{ firstLogo: 'bitcoin_logo' }}

                >
                    <p>Your payment method is Bitcoin</p>
                </RadioOption>
            </div>

            <div className={s.safeData}>
                <img src={safeData} alt="Safe Data" />
                <p>All your data are safe</p>
            </div>


            <div className={s.buttonsBlock}>
                <p>Discounts, offers and price concessions will be applied later during payment</p>

                <Button btnText='Book Now' width={400} height={54} fontSize={18} fontWeight={400} route={"/booked-ticket"} />

                <CancelButton />
            </div>



        </form>
  )
}