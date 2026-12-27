import s from './PassengerInfoForm.module.css'
import FormInput from '../FormInput/FormInput'
import type { Passenger } from '../../store/slices/bookingSlice'

interface Props {
    index: number,
    passenger: Passenger,
    onChange: (field: keyof Passenger, value: string) => void
}

export default function PassengerInfoForm({ index, passenger, onChange }: Props) {
  return (
    <div className={s.passengerInfoForm}>
        <div className={s.text}>
          <h3>Passenger {index + 1}</h3>
          <p>Please enter your contact info</p>
        </div>

        <div className={s.inputs}>
            <FormInput
              description='Full Name'
              name='fullName'
              placeholder='Your Name'
              type='text'
              width={288}
              bgColor='grey'
              value={passenger.fullName}
              onChange={value => onChange('fullName', value)}
            />

            <FormInput
              description='Phone Number'
              name='phone'
              placeholder='+91'
              type='tel'
              width={288}
              bgColor='grey'
              value={passenger.phone}
              onChange={value => onChange('phone', value)}
            />
        </div>

        <div className={s.inputs}>
            <FormInput
              description='Email'
              name='email'
              placeholder='john.doe@company.com'
              type='email'
              width={288}
              bgColor='grey'
              value={passenger.email}
              onChange={value => onChange('email', value)}
            />

            <FormInput
              description='Date of Birth'
              name='birthDate'
              placeholder='12.12.1975'
              type='text'
              width={288}
              bgColor='grey'
              value={passenger.birthDate}
              onChange={value => onChange('birthDate', value)}
            />
        </div>
    </div>
  )
}
