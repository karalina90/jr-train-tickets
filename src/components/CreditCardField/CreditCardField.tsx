import s from './CreditCardField.module.css'
import FormInput from '../FormInput/FormInput'

export default function CreditCardField() {
  return (
    <div className={s.creditCardField}>
        <div>
            <FormInput 
              className={s.input} 
              description='Card Number' 
              type='text' 
              name='card_number' 
              placeholder='0000 0000 0000 0000' 
              width={272} />

            <FormInput 
              className={s.input} 
              description='Expiration Date' 
              type='text' 
              name='expiration_date' 
              placeholder='MM / YY' 
              width={272}/>
        </div>

        <div>
            <FormInput 
              className={s.input} 
              description='Cardholder' 
              type='text' 
              name='cardholder' 
              placeholder='Cardholder Name' 
              width={272}/>

            <FormInput 
              className={s.input} 
              description='CVC' 
              type='password' 
              name='cvc' 
              placeholder='CVC' 
              width={272}/>
        </div>
    </div>
  )
}
