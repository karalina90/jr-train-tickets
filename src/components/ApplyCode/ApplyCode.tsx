import React from 'react'
import s from './ApplyCode.module.css'
import { useState, useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { applyOffer } from '../../store/slices/bookingSlice';
import { offers } from '../../store/data/offers';


export default function ApplyCode() {

    const [code, setCode] = useState('');
    const dispatch = useAppDispatch();
    const appliedOfferCode = useAppSelector(state => state.booking.appliedOfferCode);

    useEffect(() => {
        setCode(appliedOfferCode ?? '');
    }, [appliedOfferCode]);

    const handleKeyDown = (el: React.KeyboardEvent) => {
        if (el.key !== 'Enter') return;

        el.preventDefault();

        const normalized = code.trim().toUpperCase();
        const exists = offers.some(offer => offer.code === normalized);
        if (exists) dispatch(applyOffer(normalized));
    }

  return (
    <div className={s.applyCode}>
        <p>Apply Code</p>
        <input 
            type='text'
            placeholder='Enter Code'
            value={code}
            onChange={el => setCode(el.target.value)}
            onKeyDown={handleKeyDown}
        />
    </div>
  )
}
