import { type ReactNode } from 'react'
import s from './RadioOption.module.css'

interface Props {
    name: string,
    checked?: boolean,
    value: string,
    label: string,
    onChange: (value: string) => void,
    logoSrc: {
        firstLogo: string,
        secondLogo?: string
    },
    logoAlt: {
        firstLogo: string,
        secondLogo?: string
    },
    children?: ReactNode
}

export default function RadioOption({ name, checked, value, label, onChange, children, logoSrc, logoAlt }: Props) {

  return (
    <div className={s.radioBtn}>
        <label className={s.paymentOption}>
            <div className={s.paymentTitle}>
                <input 
                    type='radio' 
                    name={name}
                    value={value}
                    checked={checked}
                    onChange={() => onChange(value)}
                />

                <span>{label}</span>
            </div>

            

            <div className={s.logos}>
                {
                    checked && (
                        <>
                            <img className={s.logo} src={logoSrc.firstLogo} alt={logoAlt.firstLogo} />

                            {
                                logoSrc.secondLogo && (
                                    <img className={s.logo} src={logoSrc.secondLogo} alt={logoAlt.secondLogo} />
                                )
                            }
                        </>
                    )
                }
            </div>

        </label>

        {
            checked && children && (
                <div>{ children }</div>
            )
        }
    </div>
  )
}