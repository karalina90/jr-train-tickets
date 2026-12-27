import type { Station } from '../../types/stationsTypes'
import { useAppDispatch } from '../../store/hooks'
import type { PayloadAction } from '@reduxjs/toolkit';

interface Props {
    direction: string,
    action: (a: string) => PayloadAction<string>,
    description: string,
    stations?: Station[]
}

export default function SelectInput({ direction, action, description, stations }: Props) {

    const dispatch = useAppDispatch();

  return (
    <select 
        value={direction} 
        required
        onChange={e => dispatch(action(e.target.value))}
    >
        <option value="">{description}</option>
            {
                stations?.map(station => (
                    <option key={station.code} value={station.name}>
                        {station.name}
                    </option>
                ))
            }
    </select>
  )
}
