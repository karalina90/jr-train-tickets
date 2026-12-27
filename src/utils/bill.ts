import { meals } from '../store/data/meals'
import { offers } from '../store/data/offers'
import type { MealItem } from '../store/slices/bookingSlice'


export const EXTRA_BAGGAGE_PRICE = 500;
export const TAX_RATE = 0.05;

export function calcAge(birthDate: string): number | null {
    const [day, month, year] = birthDate.split('.').map(Number);
    if (!day || !month || !year) return null;

    const birth = new Date(year, month - 1, day);
    if (Number.isNaN(birth.getTime())) return null;

    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) age--;

    return age >= 0 ? age : null;

}

interface BillArgs {
    ticketPrice: number,
    passengersCount: number,
    mealsQty: MealItem[],
    extraBaggageCount: number,
    appliedOfferCode: string | null
}

export interface BillRow {
    label: string,
    value: string
}

export function getBill({ ticketPrice, passengersCount, mealsQty, extraBaggageCount, appliedOfferCode }: BillArgs) {
    const ticketFare = ticketPrice * passengersCount;

    const rows: BillRow[] = [{ label: 'Base Ticket Fare', value: `₹${ticketFare.toFixed(2)}` }];

    let mealsTotal = 0;
    mealsQty.forEach(item => {
        const meal = meals.find(el => el.id === item.id);
        if (!meal) return;
        const sum = meal.price * item.qty;
        mealsTotal += sum;
        rows.push({ label: meal.name, value: `₹${sum.toFixed(2)}` });
    });


    const baggageTotal = extraBaggageCount * EXTRA_BAGGAGE_PRICE;
    if (extraBaggageCount > 0) {
        rows.push({ label: 'Extra Baggage', value: `₹${baggageTotal.toFixed(2)}` });
    }


    const taxable = ticketFare + mealsTotal + baggageTotal;
    const tax = taxable * TAX_RATE;
    rows.push({ label: 'CGST & SGST', value: `₹${tax.toFixed(2)}` });


    const offer = offers.find(el => el.code === appliedOfferCode);
    let discount = 0;
    if (offer?.code === 'BOOKNOW') discount = Math.min(taxable * 0.5, 100);
    if (offer?.code === 'FIRSTTIME') discount = taxable * 0.2;
    if (discount > 0) rows.push({ label: 'Discount', value: `-₹${discount.toFixed(2)}` });


    
    const total = taxable + tax - discount;

    return { rows, total };
}