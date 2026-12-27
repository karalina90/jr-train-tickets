import s from './FormInput.module.css'

interface Props {
    className?: string,
    description: string,
    type: string,
    name: string,
    placeholder: string,
    width: number,
    bgColor?: string,
    value?: string,
    onChange?: (value: string) => void
}

export default function FormInput({ description, type, name, placeholder, bgColor, width, value, onChange, className }: Props) {

    const styles = {
        backgroundColor: bgColor === 'grey' ? 'var(--Bg-Grey)' : 'white',
        width: `${width}px`
    }

  return (
    <label className={s.input} >
        <p>{ description }</p>
        <input 
            className={className}
            type={type} 
            name={name} 
            placeholder={placeholder} 
            style={styles} 
            value={value}
            onChange={el => onChange?.(el.target.value)}
        />
    </label>
  )
  
}
