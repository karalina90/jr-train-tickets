import TicketsSearchForm from '../../components/TicketsSearchForm/TicketsSearchForm'
import s from './SearchResultsPage.module.css'
import TrainCardsContainer from '../../components/TrainCardsContainer/TrainCardsContainer'
import AddBlock from '../../components/AdBlock/AdBlock'


export default function SearchResultPage() {

  return (
    <div className={s.wrapper}>
      <h2>Search Results</h2>

      <TicketsSearchForm />
      
      <AddBlock />
      
      <div className={s.availableTrains}>
        <p id="trains">Available Trains</p>
        <TrainCardsContainer />
      </div>
      
    </div>
  )
}
