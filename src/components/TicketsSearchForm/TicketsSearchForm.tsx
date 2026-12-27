import { useEffect, useRef } from 'react'
import s from './TicketsSearchForm.module.css'
import person_icon from './person_icon.png'
import calendar_icon from './calendar_icon.png'
import minus_icon from './minus_icon.png'
import plus_icon from './plus_icon.png'

import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";
import "../../calendar.css"
import { getStations } from '../../api/stationsApi';
import { useQuery } from '@tanstack/react-query';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setFrom, setTo, setDepartureDate, setReturnDate, addPassengers, removePassengers, setTripType } from '../../store/slices/searchParamsSlice';
import SelectInput from '../SelectInput/SelectInput';

import Button from '../Button/Button';

interface Props {
    page?: string
}

export default function TicketsSearchForm({ page }: Props) {

    const dispatch = useAppDispatch();

    const { from, to, departureDate, returnDate, passengersCount, tripType } =
    useAppSelector(s => s.searchParams);

    const incr = () => dispatch(addPassengers());
    
    const decr = () => dispatch(removePassengers())

    const departureRef = useRef<HTMLInputElement>(null);
    const returnRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (!departureRef.current || !returnRef.current) return;

        const departureInput = departureRef.current;
        const returnInput = returnRef.current;

        const picker = flatpickr(departureInput, {
        mode: tripType === "round" ? "range" : "single",
        showMonths: window.innerWidth <= 704 ? 1 : 2,
        dateFormat: "d.m.Y",
        defaultDate: [departureDate, returnDate].filter(Boolean).map(d => new Date(d)),
        closeOnSelect: false,
        minDate: "today",
        disableMobile: true,
        locale: { 
            firstDayOfWeek: 1,
            weekdays: {
                shorthand: ["S", "M", "T", "W", "T", "F", "S"],
                longhand: [
                    "Sunday",
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                ],
            },
        },
        onOpen: () => {
            departureInput.classList.add("active");
            returnInput.classList.add("active");
        },

        onChange: (selectedDates, _, instance) => {
            departureInput.value = selectedDates[0]
            ? instance.formatDate(selectedDates[0], "j F Y")
            : "";
            returnInput.value = selectedDates[1]
            ? instance.formatDate(selectedDates[1], "j F Y")
            : "";
            dispatch(setDepartureDate(selectedDates[0]?.toISOString() ?? ""));
            dispatch(setReturnDate(selectedDates[1]?.toISOString() ?? ""));
        },

        onClose: () => {
            departureInput.classList.remove("active");
            returnInput.classList.remove("active");
        },

        onReady: (_, __, instance) => {
            const footer = document.createElement("div");
            footer.className = "fp-footer";

            const resetBtn = document.createElement("button");
            resetBtn.type = "button";
            resetBtn.className = "fp-reset";
            resetBtn.textContent = "Reset";

            resetBtn.onclick = () => {
            instance.clear();
            departureInput.value = "";
            returnInput.value = "";
            dispatch(setDepartureDate(""));
            dispatch(setReturnDate(""));
            };

            const applyBtn = document.createElement("button");
            applyBtn.type = "button";
            applyBtn.className = "fp-apply";
            applyBtn.textContent = "Apply";

            applyBtn.onclick = () => instance.close();

            footer.append(resetBtn, applyBtn);
            instance.calendarContainer.appendChild(footer);
        },
        });

        departureInput.value = departureDate
        ? picker.formatDate(new Date(departureDate), "j F Y")
        : "";
        returnInput.value = tripType === "round" && returnDate
        ? picker.formatDate(new Date(returnDate), "j F Y")
        : "";

        const handleResize = () => {
        const months = window.innerWidth <= 704 ? 1 : 2;

        if (picker.config.showMonths !== months) {
            picker.set("showMonths", months);
        }
        };

        window.addEventListener("resize", handleResize);

        const openFromReturn = () => picker.open(undefined, returnInput);

        returnInput.addEventListener("click", openFromReturn);
        returnInput.addEventListener("focus", openFromReturn);

        return () => {
        returnInput.removeEventListener("click", openFromReturn);
        returnInput.removeEventListener("focus", openFromReturn);
        window.removeEventListener("resize", handleResize);
        picker.destroy();
        };
    }, [tripType]);


    //Stations Query (React Query)

    const { data: stations } = useQuery({
        queryKey: ['stations'],
        queryFn: getStations
    })

    const scrollToTrains = () => {
        document.getElementById('trains')?.scrollIntoView({ behavior: 'smooth' })
}


  return (
    <form className={[s.ticketsForm, page && s.homePage].join(' ')}>
        <div>

            {/* ===TRIP TYPE BLOCK=== */}

            <label className={s.tripType}>
                <input 
                    type="radio" 
                    name="trip_type" 
                    value="round" 
                    checked={tripType === "round"} 
                    onChange={() => dispatch(setTripType("round"))} />
                Round trip
            </label>
            <label className={s.tripType}>
                <input 
                    type="radio" 
                    name="trip_type" 
                    value="one_way" 
                    checked={tripType === "one_way"} 
                    onChange={() => {
                        dispatch(setTripType("one_way"));
                        dispatch(setReturnDate(""));
                    }} />
                One way
            </label>


            {/* ===PASSENGERS COUNTER BLOCK=== */}

            <div className={s.counterBlock}>
                <img src={person_icon} alt="person_icon" />
                <div className={s.counter}>
                    <span id="counter_minus" onClick={decr}>
                        <img src={minus_icon} alt="-" />
                    </span>
                    <span id="counter_value"  className={s.counterValue}>{ passengersCount }</span>
                    <span id="counter_plus" onClick={incr}>
                        <img src={plus_icon} alt="+" />
                    </span>
                </div>
            </div>
        </div>


        {/* ===CITY SELECTION BLOCK=== */}

        <div>
            <label>
                Departure
                <SelectInput 
                    direction={from} 
                    action={setFrom} 
                    description='Your City/Station' 
                    stations={stations} 
                />
            </label>

            <label>
                Arrival
                <SelectInput 
                    direction={to} 
                    action={setTo} 
                    description='Where to?' 
                    stations={stations} 
                />
            </label>
        </div>


        {/* ===DATE BLOCK=== */}

        <div>
            
            <p>Pick your lucky day</p>

            <div>
                <div className={s.dateWrapper}>
                    <img src={calendar_icon} alt="" className={s.dateIcon} />
                    <input 
                        id="departure" 
                        type="text" 
                        placeholder="Depart" 
                        name="departure_date" 
                        autoComplete="off" 
                        ref={departureRef} 
                    />
                </div>

                <div className={s.dateWrapper}>
                    <img src={calendar_icon} alt="" className={s.dateIcon} />
                    <input 
                        id="returnDate" 
                        type="text" 
                        placeholder="Return" 
                        name="return_date" 
                        autoComplete="off" 
                        ref={returnRef} 
                        disabled={tripType === "one_way"}
                    />
                </div>
            </div>
        </div>


        {/* ===BUTTON=== */}

        <Button 
            btnText="Ticket, please!" 
            width={640} 
            height={62} 
            fontSize={20} 
            fontWeight={700} 
            route="/search-results"
            onClick={page === "homePage" ? undefined : scrollToTrains}/>
    </form>
  )
}